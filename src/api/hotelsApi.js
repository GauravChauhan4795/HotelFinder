const URL = "https://demohotelsapi.pythonanywhere.com"

async function request(endpoint) {
    const res = await fetch(`${URL}${endpoint}`);
    if (!res.ok) {
        throw new Error(`Request failed: ${res.status}`);
    }
    return res.json();
}

function buildQuery(params = {}) {
    const clean = Object.entries(params).filter(
        ([, val]) => val !== undefined && val !== null && val !== ""
    );
    return clean.length ? `?${new URLSearchParams(clean).toString()}` : "";
}

export async function getHotels(params = {}) {
    const json = await request(`/hotels/${buildQuery(params)}`);
    return {hotels:json.data ?? [], count:json.count ?? 0};
}

export async function getHotelById(id) {
    const json = await request(`/hotels/${id}/`);
    return json.data ?? json;
}