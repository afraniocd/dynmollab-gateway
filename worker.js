export default {
  async fetch(request) {

    const url = new URL(request.url);
    const query = url.searchParams.get("q");

    if (!query) {
      return new Response(
        JSON.stringify({ error: "Query parameter 'q' required" }),
        { headers: { "Content-Type": "application/json" }, status: 400 }
      );
    }

    const response = await fetch(
      `https://api.openalex.org/works?search=${encodeURIComponent(query)}&per_page=3`
    );

    const data = await response.json();

    return new Response(
      JSON.stringify({
        system: "DynMolLab Gateway",
        query: query,
        results: data.results
      }),
      { headers: { "Content-Type": "application/json" } }
    );
  }
};
