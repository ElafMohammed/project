<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>3D Map Demo - Mapbox GL JS</title>
    @vite(['resources/css/app.css', 'resources/js/app.js', 'resources/js/map-demo.js'])
</head>
<body class="bg-gray-100">
    <div class="container mx-auto px-4 py-8">
        <!-- Header -->
        <div class="mb-8">
            <h1 class="text-4xl font-bold text-gray-800 mb-2">🗺️ 3D Interactive Map</h1>
            <p class="text-gray-600">Explore the world with 3D terrain, buildings, and smooth controls</p>
        </div>

        <!-- Controls Panel -->
        <div class="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 class="text-xl font-semibold mb-4">Map Controls</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <!-- Location Buttons -->
                <button 
                    onclick="flyToLocation('newyork')" 
                    class="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded transition">
                    🗽 New York
                </button>
                <button 
                    onclick="flyToLocation('paris')" 
                    class="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded transition">
                    🗼 Paris
                </button>
                <button 
                    onclick="flyToLocation('tokyo')" 
                    class="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded transition">
                    🗾 Tokyo
                </button>
                <button 
                    onclick="flyToLocation('dubai')" 
                    class="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded transition">
                    🏙️ Dubai
                </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <!-- Style Buttons -->
                <button 
                    onclick="changeStyle('satellite')" 
                    class="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded transition">
                    🛰️ Satellite
                </button>
                <button 
                    onclick="changeStyle('streets')" 
                    class="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded transition">
                    🗺️ Streets
                </button>
                <button 
                    onclick="changeStyle('dark')" 
                    class="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded transition">
                    🌙 Dark Mode
                </button>
            </div>

            <div class="mt-4">
                <button 
                    onclick="toggleBuildings()" 
                    id="buildingsToggle"
                    class="bg-purple-500 hover:bg-purple-600 text-white font-medium py-2 px-4 rounded transition">
                    🏢 Toggle 3D Buildings
                </button>
            </div>
        </div>

        <!-- Map Container -->
        <div class="bg-white rounded-lg shadow-md p-4">
            <x-map-3d 
                id="main-map" 
                height="700px"
                center="[-74.006, 40.7128]"
                zoom="15.5"
                pitch="60"
                bearing="-17.6"
            />
        </div>

        <!-- Instructions -->
        <div class="bg-white rounded-lg shadow-md p-6 mt-6">
            <h2 class="text-xl font-semibold mb-4">🎮 How to Use</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h3 class="font-semibold text-gray-700 mb-2">Mouse Controls:</h3>
                    <ul class="list-disc list-inside text-gray-600 space-y-1">
                        <li><strong>Left Click + Drag:</strong> Pan the map</li>
                        <li><strong>Right Click + Drag:</strong> Rotate and tilt</li>
                        <li><strong>Scroll Wheel:</strong> Zoom in/out</li>
                        <li><strong>Ctrl + Drag:</strong> Rotate the map</li>
                    </ul>
                </div>
                <div>
                    <h3 class="font-semibold text-gray-700 mb-2">Touch Controls:</h3>
                    <ul class="list-disc list-inside text-gray-600 space-y-1">
                        <li><strong>One Finger:</strong> Pan the map</li>
                        <li><strong>Two Fingers:</strong> Zoom and rotate</li>
                        <li><strong>Two Fingers (vertical):</strong> Tilt/pitch</li>
                    </ul>
                </div>
            </div>
        </div>

        <!-- Setup Instructions -->
        <div class="bg-yellow-50 border-l-4 border-yellow-400 p-6 mt-6 rounded">
            <h3 class="text-lg font-semibold text-yellow-800 mb-2">⚠️ Setup Required</h3>
            <p class="text-yellow-700 mb-2">
                To use this map, you need a <strong>free Mapbox access token</strong>:
            </p>
            <ol class="list-decimal list-inside text-yellow-700 space-y-1 ml-4">
                <li>Go to <a href="https://account.mapbox.com/access-tokens/" target="_blank" class="underline font-semibold">https://account.mapbox.com/access-tokens/</a></li>
                <li>Sign up for a free account (no credit card required)</li>
                <li>Copy your default public token</li>
                <li>Open <code class="bg-yellow-100 px-2 py-1 rounded">resources/js/map3d.js</code></li>
                <li>Replace <code class="bg-yellow-100 px-2 py-1 rounded">YOUR_MAPBOX_ACCESS_TOKEN</code> with your token</li>
            </ol>
        </div>
    </div>
</body>
</html>
