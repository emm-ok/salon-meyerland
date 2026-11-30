import "server-only";

import type {
    Service,
    ServiceCatalog,
    ServiceCatalogResult,
    ServiceCategory,
} from "@/data/services";

import { mockServiceCatalog } from "@/data/mock/services";

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
    return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
    );
}

function getArray(value: unknown): unknown[] {
    return Array.isArray(value) ? value : [];
}

function getString(
    value: unknown,
    fallback = ""
): string {
    return typeof value === "string" ? value : fallback;
}

function getNullableString(value: unknown): string | null {
    return typeof value === "string" && value.trim()
        ? value
        : null;
}

function getNumber(value: unknown): number {
    if (typeof value === "number" && Number.isFinite(value)) {
        return value;
    }

    if (typeof value === "string" && value.trim()) {
        const parsed = Number(value);

        if (Number.isFinite(parsed)) {
            return parsed;
        }
    }

    return 0;
}

function normalizeCategory(
    value: unknown
): ServiceCategory | null {
    if (!isRecord(value)) {
        return null;
    }

    const id = getString(value.id);
    const name = getString(value.name);
    const slug = getString(value.slug);

    if (!id || !name || !slug) {
        return null;
    }

    return { id, name, slug };
}

function normalizeCategories(value: unknown): ServiceCategory[] {
    return getArray(value)
        .map(normalizeCategory)
        .filter(
            (category): category is ServiceCategory =>
                category !== null
        );
}

function normalizeService(
    value: unknown,
    categories: ServiceCategory[]
): Service | null {
    if (!isRecord(value)) {
        return null;
    }

    const id = getString(value.id);
    const slug = getString(value.slug);
    const name = getString(value.name);

    if (!id || !slug || !name) {
        return null;
    }

    const nestedCategory = normalizeCategory(value.category);

    const categoryId = getString(value.categoryId);

    const category =
        nestedCategory ??
        categories.find((item) => item.id === categoryId);

    if (!category) {
        return null;
    }

    const image = getNullableString(value.image);

    return {
        id,
        slug,
        name,
        description: getNullableString(value.description),
        price: getNumber(value.price),
        durationMinutes: getNumber(value.durationMinutes),
        image,
        category,
        ...(typeof value.featured === "boolean"
            ? { featured: value.featured }
            : {}),
        ...(typeof value.imageAlt === "string"
            ? { imageAlt: value.imageAlt }
            : {}),
    };
}

function unwrapPayload(payload: unknown): unknown {
    if (!isRecord(payload)) {
        return payload;
    }

    if ("data" in payload) {
        return payload.data;
    }

    if ("result" in payload) {
        return payload.result;
    }

    return payload;
}

function normalizeCatalog(payload: unknown): ServiceCatalog {
    const unwrapped = unwrapPayload(payload);

    if (!isRecord(unwrapped)) {
        throw new Error("The services API returned an invalid response.");
    }

    const categories = normalizeCategories(
        unwrapped.categories
    );

    const services = getArray(unwrapped.services)
        .map((service) => normalizeService(service, categories))
        .filter(
            (service): service is Service =>
                service !== null
        );

    if (services.length === 0 && categories.length === 0) {
        throw new Error("No service catalogue data was returned.");
    }

    return {
        services,
        categories,
    };
}

function getApiBaseUrl(): string {
    const configuredUrl = process.env.SERVICE_API_BASE_URL;

    if (configuredUrl) {
        return configuredUrl.replace(/\/$/, "");
    }

    if (process.env.VERCEL_URL) {
        return `https://${process.env.VERCEL_URL}`;
    }

    return "http://localhost:3000";
}

async function getCatalogFromApi(): Promise<ServiceCatalog> {
    const baseUrl = getApiBaseUrl();

    const response = await fetch(
        `${baseUrl}/api/booking/services`,
        {
            method: "GET",
            headers: {
                Accept: "application/json",
            },
            cache: "no-store",
        }
    );

    if (!response.ok) {
        throw new Error(
            `Services API request failed with status ${response.status}.`
        );
    }

    const payload: unknown = await response.json();

    return normalizeCatalog(payload);
}

export async function getServiceCatalog(): Promise<ServiceCatalogResult> {
    const source = process.env.SERVICE_DATA_SOURCE ?? "mock";

    if (source !== "api") {
        return {
            ...mockServiceCatalog,
            source: "mock",
        };
    }

    try {
        const catalog = await getCatalogFromApi();

        return {
            ...catalog,
            source: "api",
        };
    } catch (error) {
        console.error("[Services] API retrieval failed:", error);

        return {
            ...mockServiceCatalog,
            source: "mock",
            warning:
                "Live service data is temporarily unavailable. Showing sample service information instead.",
        };
    }
}