import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

/**
 * Initialize a 3D Mapbox map with terrain and buildings
 * @param {string} containerId - The ID of the container element
 * @param {object} options - Configuration options
 * @returns {mapboxgl.Map} The initialized map instance
 */
export function initMap3D(containerId, options = {}) {
    // Set your Mapbox access token here
    // Get your free token at: https://account.mapbox.com/access-tokens/
    mapboxgl.accessToken = options.accessToken || 'YOUR_MAPBOX_ACCESS_TOKEN';

    // Default configuration
    const defaultConfig = {
        container: containerId,
        style: 'mapbox://styles/mapbox/satellite-streets-v12', // 3D-ready style
        center: options.center || [-74.006, 40.7128], // Default: New York City
        zoom: options.zoom || 15.5,
        pitch: options.pitch || 60, // Tilt angle (0-85)
        bearing: options.bearing || -17.6, // Rotation angle
        antialias: true // Smooth 3D rendering
    };

    // Create the map
    const map = new mapboxgl.Map(defaultConfig);

    // Add navigation controls (zoom, rotation, pitch)
    map.addControl(new mapboxgl.NavigationControl({
        visualizePitch: true
    }), 'top-right');

    // Add fullscreen control
    map.addControl(new mapboxgl.FullscreenControl(), 'top-right');

    // Add geolocate control (find user's location)
    map.addControl(new mapboxgl.GeolocateControl({
        positionOptions: {
            enableHighAccuracy: true
        },
        trackUserLocation: true,
        showUserHeading: true
    }), 'top-right');

    // Add scale control
    map.addControl(new mapboxgl.ScaleControl({
        maxWidth: 100,
        unit: 'metric'
    }), 'bottom-left');

    // When the map loads, add 3D terrain and buildings
    map.on('load', () => {
        // Add 3D terrain
        map.addSource('mapbox-dem', {
            'type': 'raster-dem',
            'url': 'mapbox://mapbox.mapbox-terrain-dem-v1',
            'tileSize': 512,
            'maxzoom': 14
        });

        map.setTerrain({
            'source': 'mapbox-dem',
            'exaggeration': options.terrainExaggeration || 1.5 // Height multiplier
        });

        // Add 3D buildings layer
        const layers = map.getStyle().layers;
        const labelLayerId = layers.find(
            (layer) => layer.type === 'symbol' && layer.layout['text-field']
        )?.id;

        map.addLayer({
            'id': '3d-buildings',
            'source': 'composite',
            'source-layer': 'building',
            'filter': ['==', 'extrude', 'true'],
            'type': 'fill-extrusion',
            'minzoom': 15,
            'paint': {
                'fill-extrusion-color': '#aaa',
                'fill-extrusion-height': [
                    'interpolate',
                    ['linear'],
                    ['zoom'],
                    15,
                    0,
                    15.05,
                    ['get', 'height']
                ],
                'fill-extrusion-base': [
                    'interpolate',
                    ['linear'],
                    ['zoom'],
                    15,
                    0,
                    15.05,
                    ['get', 'min_height']
                ],
                'fill-extrusion-opacity': 0.6
            }
        }, labelLayerId);

        // Add sky layer for atmosphere
        map.addLayer({
            'id': 'sky',
            'type': 'sky',
            'paint': {
                'sky-type': 'atmosphere',
                'sky-atmosphere-sun': [0.0, 0.0],
                'sky-atmosphere-sun-intensity': 15
            }
        });

        // Trigger custom load event
        if (options.onLoad) {
            options.onLoad(map);
        }
    });

    // Handle errors
    map.on('error', (e) => {
        console.error('Map error:', e);
    });

    return map;
}

/**
 * Add a marker to the map
 * @param {mapboxgl.Map} map - The map instance
 * @param {array} coordinates - [longitude, latitude]
 * @param {object} options - Marker options
 */
export function addMarker(map, coordinates, options = {}) {
    const marker = new mapboxgl.Marker({
        color: options.color || '#FF0000',
        draggable: options.draggable || false
    })
        .setLngLat(coordinates)
        .addTo(map);

    if (options.popup) {
        const popup = new mapboxgl.Popup({ offset: 25 })
            .setHTML(options.popup);
        marker.setPopup(popup);
    }

    return marker;
}

/**
 * Fly to a specific location with animation
 * @param {mapboxgl.Map} map - The map instance
 * @param {array} coordinates - [longitude, latitude]
 * @param {number} zoom - Zoom level
 */
export function flyTo(map, coordinates, zoom = 15) {
    map.flyTo({
        center: coordinates,
        zoom: zoom,
        pitch: 60,
        bearing: 0,
        essential: true,
        duration: 3000
    });
}

/**
 * Toggle 3D buildings visibility
 * @param {mapboxgl.Map} map - The map instance
 * @param {boolean} visible - Show or hide buildings
 */
export function toggle3DBuildings(map, visible) {
    map.setLayoutProperty(
        '3d-buildings',
        'visibility',
        visible ? 'visible' : 'none'
    );
}

/**
 * Change map style
 * @param {mapboxgl.Map} map - The map instance
 * @param {string} style - Style URL or preset name
 */
export function changeMapStyle(map, style) {
    const styles = {
        'satellite': 'mapbox://styles/mapbox/satellite-streets-v12',
        'streets': 'mapbox://styles/mapbox/streets-v12',
        'outdoors': 'mapbox://styles/mapbox/outdoors-v12',
        'light': 'mapbox://styles/mapbox/light-v11',
        'dark': 'mapbox://styles/mapbox/dark-v11'
    };

    map.setStyle(styles[style] || style);
}
