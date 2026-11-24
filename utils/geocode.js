// Δωρεάν αντικατάσταση του fromAddress του react-geocode (OpenStreetMap / Nominatim).
// Επιστρέφει { results: [{ geometry: { location: { lat, lng } } }] }, ίδια μορφή με το Google.

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function search(query) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`;
  const res = await fetch(url, { headers: { 'Accept-Language': 'en' } });
  if (!res.ok) return [];
  return res.json();
}

export async function fromAddress(address) {
  const parts = address.trim().split(/\s+/);
  const attempts = [
    parts.join(' '),                // πλήρης διεύθυνση
    parts.slice(0, -1).join(' '),   // χωρίς ταχυδρομικό κώδικα
    parts.slice(-3, -1).join(' '),  // μόνο πόλη + πολιτεία
  ];

  for (let i = 0; i < attempts.length; i++) {
    const query = attempts[i];
    if (!query) continue;

    // Το Nominatim επιτρέπει το πολύ 1 αίτημα το δευτερόλεπτο
    if (i > 0) await wait(1000);

    const data = await search(query);
    if (data.length > 0) {
      return {
        results: [
          {
            geometry: {
              location: {
                lat: parseFloat(data[0].lat),
                lng: parseFloat(data[0].lon),
              },
            },
          },
        ],
      };
    }
  }

  return { results: [] };
}
