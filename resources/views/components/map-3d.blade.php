@props([
    'id' => 'map',
    'height' => '600px',
    'center' => '[-74.006, 40.7128]',
    'zoom' => '15.5',
    'pitch' => '60',
    'bearing' => '-17.6'
])

<div 
    id="{{ $id }}" 
    class="rounded-lg shadow-lg"
    style="height: {{ $height }};"
    data-center="{{ $center }}"
    data-zoom="{{ $zoom }}"
    data-pitch="{{ $pitch }}"
    data-bearing="{{ $bearing }}"
></div>
