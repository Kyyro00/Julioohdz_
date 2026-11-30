const mediaAssets = {
    hero: {
        path: "Media/Foto analógica 1.jpeg",
        fallback: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2400&q=88"
    },
    "Te0.2": {
        path: "Media/Te0.2.jpg",
        fallback: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1500&q=85"
    },
    materiaViva: {
        path: "Media/Microduck-01.jpeg",
        fallback: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=85"
    },
    luzDeNoche: {
        path: "Media/Microduck-01.jpeg",
        fallback: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=85"
    },
    puntoDeFuga: {
        path: "Media/Microduck-01.jpeg",
        fallback: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=85"
    },
    ritmoNatural: {
        path: "Media/Microduck-01.jpeg",
        fallback: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85"
    },
    estudio: {
        path: "Media/Microduck-01.jpeg",
        fallback: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85"
    },
    proceso: {
        path: "Media/Microduck-01.jpeg",
        fallback: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85"
    },
    apuntes: {
        path: "Media/Microduck-01.jpeg",
        fallback: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85"
    }
};

const useLocalMedia = true;

window.siteMedia = Object.fromEntries(
    Object.entries(mediaAssets).map(([name, asset]) => [
        name,
        {
            ...asset,
            background: useLocalMedia
                ? `url("${asset.path}"), url("${asset.fallback}")`
                : `url("${asset.fallback}")`
        }
    ])
);

document.querySelectorAll("[data-media]").forEach((element) => {
    const asset = window.siteMedia[element.dataset.media];
    if (!asset) throw new Error(`Unknown media asset: ${element.dataset.media}`);

    if (element.classList.contains("hero")) {
        element.style.setProperty("--hero-image", asset.background);
    } else {
        element.style.backgroundImage = asset.background;
    }
});
