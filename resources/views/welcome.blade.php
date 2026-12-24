<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>SAVORA - Makanan</title>
        <link rel="icon" type="image/png" href="/logo-savora.png">
        <meta name="description" content="Jelajahi restoran favorit Anda dan nikmati makanan lezat yang diantar segar ke pintu Anda bersama SAVORA.">

        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.jsx'])
    </head>
    <body class="bg-white text-[#202020] antialiased selection:bg-[#FFF0E5] selection:text-[#F36B16]">
        <div id="app"></div>
    </body>
</html>
