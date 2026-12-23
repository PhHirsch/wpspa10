/* Español WP 10 – Login, Münzen, Avatar (gemeinsam für alle Spiele) */
(function () {
  // Web-App-URL aus Google Apps Script (Bereitstellung). Leer = ohne Login.
  const API_URL = "https://script.google.com/macros/s/AKfycbzZzeJVaUzP44nWGEPVJd4OLE-7BDDc20D-nrb33VRVRk-rdzYZJPHmP1dvxG3U3hN66w/exec";

  const CATALOG = [{"id": "skin1", "slot": "skin", "name": "Tono 1", "price": 0, "color": "#f6d7c3"}, {"id": "skin2", "slot": "skin", "name": "Tono 2", "price": 0, "color": "#eec1a0"}, {"id": "skin3", "slot": "skin", "name": "Tono 3", "price": 0, "color": "#d9a177"}, {"id": "skin4", "slot": "skin", "name": "Tono 4", "price": 0, "color": "#b97d53"}, {"id": "skin5", "slot": "skin", "name": "Tono 5", "price": 0, "color": "#8d5a3b"}, {"id": "skin6", "slot": "skin", "name": "Tono 6", "price": 0, "color": "#5c3a24"}, {"id": "eye-brown", "slot": "eyes", "name": "Marrón", "price": 0, "color": "#6b4428"}, {"id": "eye-dark", "slot": "eyes", "name": "Castaño oscuro", "price": 0, "color": "#3a2416"}, {"id": "eye-blue", "slot": "eyes", "name": "Azul", "price": 0, "color": "#3c7fc4"}, {"id": "eye-green", "slot": "eyes", "name": "Verde", "price": 0, "color": "#4f8a4a"}, {"id": "eye-grey", "slot": "eyes", "name": "Gris", "price": 0, "color": "#7c8a96"}, {"id": "lash-off", "slot": "lashes", "name": "Sencillo", "price": 0}, {"id": "lash-on", "slot": "lashes", "name": "Pestañas", "price": 0}, {"id": "hs-short", "slot": "hairstyle", "name": "Corto", "price": 0, "kind": "short"}, {"id": "hs-buzz", "slot": "hairstyle", "name": "Rapado", "price": 0, "kind": "buzz"}, {"id": "hs-curly", "slot": "hairstyle", "name": "Rizado", "price": 0, "kind": "curly"}, {"id": "hs-bob", "slot": "hairstyle", "name": "Media melena", "price": 0, "kind": "bob"}, {"id": "hs-long", "slot": "hairstyle", "name": "Largo", "price": 0, "kind": "long"}, {"id": "hs-ponytail", "slot": "hairstyle", "name": "Coleta", "price": 0, "kind": "ponytail"}, {"id": "hs-bun", "slot": "hairstyle", "name": "Moño", "price": 0, "kind": "bun"}, {"id": "hs-braids", "slot": "hairstyle", "name": "Trenzas", "price": 0, "kind": "braids"}, {"id": "hs-scarf-blue", "slot": "hairstyle", "name": "Pañuelo azul", "price": 0, "kind": "scarf", "color": "#3a6fc0"}, {"id": "hs-scarf-black", "slot": "hairstyle", "name": "Pañuelo negro", "price": 0, "kind": "scarf", "color": "#2a2730"}, {"id": "hs-scarf-cream", "slot": "hairstyle", "name": "Pañuelo crema", "price": 0, "kind": "scarf", "color": "#eadfcb"}, {"id": "hs-scarf-rose", "slot": "hairstyle", "name": "Pañuelo rosa", "price": 0, "kind": "scarf", "color": "#d88aa4"}, {"id": "hs-scarf-green", "slot": "hairstyle", "name": "Pañuelo verde", "price": 0, "kind": "scarf", "color": "#3f8f78"}, {"id": "hs-scarf-wine", "slot": "hairstyle", "name": "Pañuelo burdeos", "price": 0, "kind": "scarf", "color": "#8a2f45"}, {"id": "hc-black", "slot": "haircolor", "name": "Negro", "price": 0, "color": "#1e1915"}, {"id": "hc-darkbrown", "slot": "haircolor", "name": "Castaño oscuro", "price": 0, "color": "#3b2618"}, {"id": "hc-brown", "slot": "haircolor", "name": "Marrón", "price": 0, "color": "#6b4226"}, {"id": "hc-lightbrown", "slot": "haircolor", "name": "Castaño claro", "price": 0, "color": "#9a6a40"}, {"id": "hc-blonde", "slot": "haircolor", "name": "Rubio", "price": 0, "color": "#d9b45c"}, {"id": "hc-ginger", "slot": "haircolor", "name": "Pelirrojo", "price": 0, "color": "#b9562a"}, {"id": "hc-blue", "slot": "haircolor", "name": "Azul", "price": 150, "color": "#3a78d8"}, {"id": "hc-pink", "slot": "haircolor", "name": "Rosa", "price": 150, "color": "#e66aa8"}, {"id": "hc-purple", "slot": "haircolor", "name": "Morado", "price": 150, "color": "#8a5cd0"}, {"id": "hc-green", "slot": "haircolor", "name": "Verde", "price": 150, "color": "#3fa86a"}, {"id": "hc-silver", "slot": "haircolor", "name": "Plateado", "price": 200, "color": "#c9ced6"}, {"id": "hc-rainbow", "slot": "haircolor", "name": "Arcoíris ✨", "price": 800, "color": "#e66aa8", "fx": "rainbow", "lvl": 4}, {"id": "top-tshirt-white", "slot": "top", "name": "Camiseta blanca", "price": 0, "kind": "tshirt", "color": "#f2f2f0"}, {"id": "top-tshirt-navy", "slot": "top", "name": "Camiseta azul marino", "price": 40, "kind": "tshirt", "color": "#2d3e66"}, {"id": "top-tshirt-red", "slot": "top", "name": "Camiseta roja", "price": 40, "kind": "tshirt", "color": "#cf3b3b"}, {"id": "top-tshirt-yellow", "slot": "top", "name": "Camiseta amarilla", "price": 40, "kind": "tshirt", "color": "#f0c03a"}, {"id": "top-hoodie-grey", "slot": "top", "name": "Sudadera gris", "price": 60, "kind": "hoodie", "color": "#8d939c"}, {"id": "top-hoodie-pink", "slot": "top", "name": "Sudadera rosa", "price": 70, "kind": "hoodie", "color": "#e86aa6"}, {"id": "top-hoodie-green", "slot": "top", "name": "Sudadera verde", "price": 70, "kind": "hoodie", "color": "#3f9a6e"}, {"id": "top-hoodie-black", "slot": "top", "name": "Sudadera negra", "price": 80, "kind": "hoodie", "color": "#2a2b30"}, {"id": "top-sweater-purple", "slot": "top", "name": "Jersey morado", "price": 90, "kind": "sweater", "color": "#7e5cc4"}, {"id": "top-sweater-cream", "slot": "top", "name": "Jersey crema", "price": 90, "kind": "sweater", "color": "#eadfc8"}, {"id": "top-jacket", "slot": "top", "name": "Chaqueta vaquera", "price": 180, "kind": "jacket", "color": "#4a6d9c"}, {"id": "top-football", "slot": "top", "name": "Camiseta de fútbol", "price": 200, "kind": "football", "color": "#d23b3b"}, {"id": "top-dress-teal", "slot": "top", "name": "Vestido turquesa", "price": 200, "kind": "dress", "color": "#2fa79a"}, {"id": "top-dress-red", "slot": "top", "name": "Vestido rojo", "price": 220, "kind": "dress", "color": "#c8324a"}, {"id": "top-detective", "slot": "top", "name": "Gabardina de detective", "price": 400, "kind": "detective", "color": "#b8935a"}, {"id": "top-space", "slot": "top", "name": "Traje espacial", "price": 450, "kind": "space", "color": "#eef1f5"}, {"id": "top-xmas", "slot": "top", "name": "Jersey de Navidad 🎄", "price": 150, "kind": "xmas", "color": "#c8312b", "months": [12]}, {"id": "hat-none", "slot": "hat", "name": "Sin sombrero", "price": 0}, {"id": "hat-bow", "slot": "hat", "name": "Lazo", "price": 50, "kind": "bow", "color": "#ff4f8b"}, {"id": "hat-cap-red", "slot": "hat", "name": "Gorra roja", "price": 60, "kind": "cap", "color": "#cf3b3b"}, {"id": "hat-cap-blue", "slot": "hat", "name": "Gorra azul", "price": 60, "kind": "cap", "color": "#2f5fb3"}, {"id": "hat-beanie-yellow", "slot": "hat", "name": "Gorro amarillo", "price": 70, "kind": "beanie", "color": "#e9b62f"}, {"id": "hat-beanie-grey", "slot": "hat", "name": "Gorro gris", "price": 70, "kind": "beanie", "color": "#7d838c"}, {"id": "hat-santa", "slot": "hat", "name": "Gorro de Papá Noel 🎄", "price": 100, "kind": "santa", "color": "#c8312b", "months": [12]}, {"id": "hat-bunny", "slot": "hat", "name": "Orejas de conejo 🐣", "price": 120, "kind": "bunny", "color": "#f4f1ea", "months": [3, 4]}, {"id": "hat-flowers", "slot": "hat", "name": "Corona de flores 🌼", "price": 120, "kind": "flowers", "color": "#ff8fb1", "months": [6, 7]}, {"id": "hat-detective", "slot": "hat", "name": "Sombrero de detective", "price": 350, "kind": "detective", "color": "#7d6a4f"}, {"id": "hat-crown", "slot": "hat", "name": "Corona 👑", "price": 1200, "kind": "crown", "color": "#f2c230", "fx": "sparkle", "lvl": 6}, {"id": "gl-none", "slot": "glasses", "name": "Sin gafas", "price": 0}, {"id": "gl-round", "slot": "glasses", "name": "Gafas redondas", "price": 50, "kind": "round"}, {"id": "gl-square", "slot": "glasses", "name": "Gafas cuadradas", "price": 60, "kind": "square"}, {"id": "gl-sun", "slot": "glasses", "name": "Gafas de sol", "price": 180, "kind": "sun"}, {"id": "gl-heart", "slot": "glasses", "name": "Gafas de corazón", "price": 350, "kind": "heart"}, {"id": "gl-star", "slot": "glasses", "name": "Gafas de estrella", "price": 400, "kind": "star"}, {"id": "jw-none", "slot": "jewellery", "name": "Nada", "price": 0}, {"id": "jw-studs", "slot": "jewellery", "name": "Pendientes de oro", "price": 50, "kind": "studs"}, {"id": "jw-hoops", "slot": "jewellery", "name": "Aros", "price": 80, "kind": "hoops"}, {"id": "ex-none", "slot": "extra", "name": "Nada", "price": 0}, {"id": "ex-headphones", "slot": "extra", "name": "Cascos", "price": 220, "kind": "headphones"}, {"id": "ex-cat", "slot": "extra", "name": "Gato", "price": 450, "kind": "cat"}, {"id": "ex-dog", "slot": "extra", "name": "Perro", "price": 450, "kind": "dog"}, {"id": "bg-plain", "slot": "bg", "name": "Claro", "price": 0, "kind": "plain", "color": "#e7ecf4"}, {"id": "bg-blue", "slot": "bg", "name": "Azul", "price": 0, "kind": "plain", "color": "#cfe0f5"}, {"id": "bg-mint", "slot": "bg", "name": "Menta", "price": 40, "kind": "plain", "color": "#cdeee0"}, {"id": "bg-sunset", "slot": "bg", "name": "Atardecer", "price": 120, "kind": "sunset"}, {"id": "bg-london", "slot": "bg", "name": "Londres", "price": 150, "kind": "london"}, {"id": "bg-beach", "slot": "bg", "name": "Playa", "price": 150, "kind": "beach"}, {"id": "bg-snow", "slot": "bg", "name": "Noche de nieve 🎄", "price": 120, "kind": "snow", "months": [12]}, {"id": "bg-space", "slot": "bg", "name": "Espacio", "price": 250, "kind": "space"}, {"id": "bg-gold", "slot": "bg", "name": "Purpurina dorada ✨", "price": 900, "kind": "gold", "lvl": 5}, {"id": "bg-galaxy", "slot": "bg", "name": "Galaxia (animada) ✨", "price": 1500, "kind": "galaxy", "lvl": 8}, {"id": "eye-hetero", "slot": "eyes", "name": "Dos colores", "price": 0, "color": "#3c7fc4", "kind": "hetero"}, {"id": "eye-cat", "slot": "eyes", "name": "Ojos de gato", "price": 400, "color": "#c8b820", "kind": "cat"}, {"id": "eye-galaxy", "slot": "eyes", "name": "Ojos de galaxia ✨", "price": 500, "color": "#8a3cc4", "kind": "galaxy"}, {"id": "eye-glow", "slot": "eyes", "name": "Ojos brillantes ✨", "price": 700, "color": "#3ff0ff", "kind": "glow", "lvl": 5}, {"id": "face-none", "slot": "face", "name": "Nada", "price": 0}, {"id": "face-freckles", "slot": "face", "name": "Pecas", "price": 0, "kind": "freckles"}, {"id": "face-star", "slot": "face", "name": "Pegatina de estrella", "price": 80, "kind": "star"}, {"id": "face-glitter", "slot": "face", "name": "Mejillas con purpurina ✨", "price": 120, "kind": "glitter"}, {"id": "face-tiger", "slot": "face", "name": "Pintura de tigre", "price": 300, "kind": "tiger"}, {"id": "face-mask", "slot": "face", "name": "Antifaz de héroe", "price": 350, "kind": "mask"}, {"id": "face-cyborg", "slot": "face", "name": "Cíborg ✨", "price": 900, "kind": "cyborg", "lvl": 6}, {"id": "hc-split", "slot": "haircolor", "name": "Mitad y mitad", "price": 400, "color": "#e66aa8", "fx": "split"}, {"id": "hc-neon", "slot": "haircolor", "name": "Neón ✨", "price": 600, "color": "#2ff3e0", "fx": "neon"}, {"id": "hc-fire", "slot": "haircolor", "name": "Pelo de fuego 🔥", "price": 900, "color": "#ff7a1a", "fx": "fire", "lvl": 6}, {"id": "hc-galaxy", "slot": "haircolor", "name": "Pelo de galaxia ✨", "price": 1000, "color": "#5a2ca0", "fx": "galaxy", "lvl": 7}, {"id": "top-hoexter", "slot": "top", "name": "Sudadera Höxter", "price": 120, "kind": "hoodie", "color": "#1f4e8c", "text": "HÖXTER"}, {"id": "top-school", "slot": "top", "name": "Sudadera del insti", "price": 150, "kind": "hoodie", "color": "#2a2b30", "text": "SEK HX"}, {"id": "top-hero", "slot": "top", "name": "Traje de superhéroe", "price": 500, "kind": "hero", "color": "#2f5fd0"}, {"id": "top-galaxy", "slot": "top", "name": "Sudadera galaxia ✨", "price": 700, "kind": "galaxyhoodie", "color": "#2a1d5c"}, {"id": "top-armor", "slot": "top", "name": "Armadura de caballero", "price": 800, "kind": "armor", "color": "#b9c1cc", "lvl": 5}, {"id": "top-led", "slot": "top", "name": "Chaqueta LED ✨", "price": 1000, "kind": "led", "color": "#1d1f26", "lvl": 7}, {"id": "hat-party", "slot": "hat", "name": "Gorro de fiesta", "price": 100, "kind": "party"}, {"id": "hat-chef", "slot": "hat", "name": "Gorro de cocinero", "price": 150, "kind": "chef"}, {"id": "hat-catears", "slot": "hat", "name": "Orejas de gato", "price": 200, "kind": "catears"}, {"id": "hat-devil", "slot": "hat", "name": "Cuernos de diablo", "price": 300, "kind": "devil"}, {"id": "hat-pirate", "slot": "hat", "name": "Sombrero pirata", "price": 400, "kind": "pirate"}, {"id": "hat-viking", "slot": "hat", "name": "Casco vikingo", "price": 450, "kind": "viking"}, {"id": "hat-propeller", "slot": "hat", "name": "Gorra con hélice ✨", "price": 450, "kind": "propeller"}, {"id": "hat-wizard", "slot": "hat", "name": "Sombrero de mago ✨", "price": 500, "kind": "wizard"}, {"id": "hat-unicorn", "slot": "hat", "name": "Cuerno de unicornio 🦄", "price": 700, "kind": "unicorn", "lvl": 4}, {"id": "hat-astro", "slot": "hat", "name": "Casco de astronauta", "price": 800, "kind": "astro", "lvl": 5}, {"id": "hat-halo", "slot": "hat", "name": "Aureola ✨", "price": 1000, "kind": "halo", "lvl": 7}, {"id": "gl-retro-carey", "slot": "glasses", "name": "Gafas retro de carey", "price": 220, "kind": "frame", "shape": "browline", "color": "carey", "metal": "#c9a24a"}, {"id": "gl-retro-negro", "slot": "glasses", "name": "Gafas retro negras", "price": 180, "kind": "frame", "shape": "browline", "color": "#1d1d22", "metal": "#b8bcc4", "edge": "#000"}, {"id": "gl-retro-rojo", "slot": "glasses", "name": "Gafas retro rojas", "price": 180, "kind": "frame", "shape": "browline", "color": "#a8142c", "metal": "#c9a24a", "edge": "#5a0010"}, {"id": "gl-redondas-oro", "slot": "glasses", "name": "Gafas redondas doradas", "price": 150, "kind": "frame", "shape": "round", "thin": true, "metal": "#d4a93a"}, {"id": "gl-redondas-carey", "slot": "glasses", "name": "Gafas redondas de carey", "price": 180, "kind": "frame", "shape": "round", "color": "carey"}, {"id": "gl-pasta", "slot": "glasses", "name": "Gafas de pasta negras", "price": 120, "kind": "frame", "shape": "rect", "color": "#141416"}, {"id": "gl-transp", "slot": "glasses", "name": "Gafas transparentes", "price": 140, "kind": "frame", "shape": "rect", "color": "rgba(220,235,255,.75)", "thick": 3}, {"id": "gl-azul", "slot": "glasses", "name": "Gafas azules", "price": 130, "kind": "frame", "shape": "rect", "color": "#2a6ad8", "thick": 3}, {"id": "gl-gato-negro", "slot": "glasses", "name": "Gafas ojo de gato negras", "price": 160, "kind": "frame", "shape": "cateye", "color": "#141416"}, {"id": "gl-gato-rosa", "slot": "glasses", "name": "Gafas ojo de gato rosas", "price": 160, "kind": "frame", "shape": "cateye", "color": "#ff5fa8"}, {"id": "gl-aviador", "slot": "glasses", "name": "Gafas de aviador", "price": 200, "kind": "frame", "shape": "aviator", "metal": "#d4a93a"}, {"id": "gl-aviador-sol", "slot": "glasses", "name": "Gafas de sol de aviador 😎", "price": 250, "kind": "frame", "shape": "aviator", "metal": "#d4a93a", "tint": "rgba(40,70,40,.8)"}, {"id": "gl-hex", "slot": "glasses", "name": "Gafas hexagonales", "price": 170, "kind": "frame", "shape": "hex", "metal": "#b8bcc4"}, {"id": "gl-deporte", "slot": "glasses", "name": "Gafas de sol deportivas 🌈", "price": 280, "kind": "frame", "shape": "sport", "color": "#1d1d22", "tint": "mirror"}, {"id": "gl-3d", "slot": "glasses", "name": "Gafas 3D", "price": 150, "kind": "3d"}, {"id": "gl-monocle", "slot": "glasses", "name": "Monóculo", "price": 250, "kind": "monocle"}, {"id": "gl-pixel", "slot": "glasses", "name": "Gafas píxel", "price": 300, "kind": "pixel"}, {"id": "gl-vr", "slot": "glasses", "name": "Gafas de realidad virtual", "price": 500, "kind": "vr"}, {"id": "gl-visor", "slot": "glasses", "name": "Visor cíber ✨", "price": 900, "kind": "visor", "lvl": 6}, {"id": "ex-hamster", "slot": "extra", "name": "Hámster", "price": 300, "kind": "hamster"}, {"id": "ex-parrot", "slot": "extra", "name": "Loro", "price": 400, "kind": "parrot"}, {"id": "ex-owl", "slot": "extra", "name": "Búho", "price": 450, "kind": "owl"}, {"id": "ex-drone", "slot": "extra", "name": "Dron robot ✨", "price": 700, "kind": "drone", "lvl": 5}, {"id": "ex-dragon", "slot": "extra", "name": "Dragón bebé ✨", "price": 1500, "kind": "dragon", "lvl": 8}, {"id": "aura-none", "slot": "aura", "name": "Sin aura", "price": 0}, {"id": "aura-hearts", "slot": "aura", "name": "Corazones flotantes ✨", "price": 300, "kind": "hearts"}, {"id": "aura-sparkle", "slot": "aura", "name": "Destellos ✨", "price": 500, "kind": "sparkle"}, {"id": "aura-lightning", "slot": "aura", "name": "Rayos ⚡", "price": 900, "kind": "lightning", "lvl": 6}, {"id": "aura-fire", "slot": "aura", "name": "Aura de fuego 🔥", "price": 1000, "kind": "fire", "lvl": 7}, {"id": "aura-gold", "slot": "aura", "name": "Aura dorada ✨", "price": 1200, "kind": "gold", "lvl": 8}, {"id": "bg-corvey", "slot": "bg", "name": "Castillo de Corvey", "price": 150, "kind": "corvey"}, {"id": "bg-weser", "slot": "bg", "name": "Río Weser", "price": 150, "kind": "weser"}, {"id": "bg-underwater", "slot": "bg", "name": "Bajo el mar ✨", "price": 400, "kind": "underwater"}, {"id": "bg-disco", "slot": "bg", "name": "Discoteca ✨", "price": 600, "kind": "disco"}, {"id": "bg-volcano", "slot": "bg", "name": "Volcán ✨", "price": 700, "kind": "volcano", "lvl": 4}, {"id": "bg-code", "slot": "bg", "name": "Lluvia de código ✨", "price": 800, "kind": "code", "lvl": 5}, {"id": "bg-fireworks", "slot": "bg", "name": "Fuegos artificiales ✨", "price": 1000, "kind": "fireworks", "lvl": 6}, {"id": "bg-aurora", "slot": "bg", "name": "Auroras boreales ✨", "price": 1200, "kind": "aurora", "lvl": 7}, {"id": "top-abs-shirt", "slot": "top", "name": "Camiseta de graduación 2027", "price": 120, "kind": "abishirt", "color": "#1d1d22", "l1": "ABSCHLUSS", "l2": "2027"}, {"id": "top-abs-hoodie", "slot": "top", "name": "Sudadera de graduación 2027", "price": 180, "kind": "abihoodie", "color": "#1d3a6e", "l1": "10er", "l2": "2027"}, {"id": "top-abs-gala", "slot": "top", "name": "Traje de gala", "price": 300, "kind": "gala", "color": "#1d1d22", "lvl": 3}, {"id": "top-abs-dress", "slot": "top", "name": "Vestido de gala", "price": 300, "kind": "dress", "color": "#1c2a6b", "lvl": 3}, {"id": "top-abs-dress-gold", "slot": "top", "name": "Vestido de gala dorado ✨", "price": 450, "kind": "dress", "color": "#d4a93a", "lvl": 5}, {"id": "top-abs-toga", "slot": "top", "name": "Toga de graduación", "price": 350, "kind": "toga", "color": "#20243a", "lvl": 4, "l3": "ABSCHLUSS 27", "l4": "SEK HX"}, {"id": "hat-birrete", "slot": "hat", "name": "Birrete", "price": 250, "kind": "birrete", "color": "#20243a", "lvl": 4, "l2": "2027"}, {"id": "top-judogi", "slot": "top", "name": "Kimono de judo 🥋", "price": 120, "kind": "judogi", "color": "#fbfbf8", "unit": 2}, {"id": "top-delantal", "slot": "top", "name": "Delantal de cocina 🍳", "price": 80, "kind": "delantal", "color": "#ff8a2a", "unit": 9}, {"id": "hat-flornb", "slot": "hat", "name": "Flor de Nochebuena para el pelo 🌺", "price": 50, "kind": "flornb", "adv": 10}, {"id": "ex-bufanda", "slot": "extra", "name": "Bufanda de estrellas 🧣", "price": 80, "kind": "bufanda", "adv": 20}, {"id": "top-club-fck", "slot": "top", "name": "Camiseta 1. FC Kaiserslautern ⚽", "price": 200, "kind": "club", "color": "#c8102e", "trim": "#fff", "numc": "#fff", "shoulder": "#fff"}, {"id": "top-club-ger", "slot": "top", "name": "Camiseta de Alemania ⚽", "price": 200, "kind": "club", "color": "#f4f4f2", "pat": "band", "band": ["#1d1d1d", "#dd0000", "#ffce00"], "trim": "#1d1d1d", "numc": "#1d1d1d", "stars": 4, "starc": "#d4a93a"}, {"id": "top-club-esp", "slot": "top", "name": "Camiseta de España (selección) ⚽", "price": 200, "kind": "club", "color": "#c60b1e", "trim": "#f1bf00", "collar": "#1f2a5a", "numc": "#f1bf00", "shoulder": "#f1bf00", "stars": 1, "starc": "#f1bf00"}, {"id": "top-club-scp", "slot": "top", "name": "Camiseta SC Paderborn 07 ⚽", "price": 200, "kind": "club", "color": "#0057a8", "pat": "pin", "c2": "#14161c", "trim": "#14161c", "collar": "#fff", "numc": "#fff", "shoulder": "#14161c"}];
  const SLOTS = ["skin", "eyes", "lashes", "face", "hairstyle", "haircolor", "top", "hat", "glasses", "jewellery", "extra", "aura", "bg"];
  const TABS = [["Cara", ["skin", "eyes", "lashes", "face"]], ["Pelo", ["hairstyle", "haircolor"]], ["Ropa", ["top"]], ["Sombreros", ["hat"]], ["Gafas", ["glasses"]], ["Joyas", ["jewellery"]], ["Extras", ["extra", "aura"]], ["Fondos", ["bg"]]];
  const SLOTNAME = { skin: "Tono de piel", eyes: "Ojos", lashes: "Forma de los ojos", face: "Pintura y pegatinas", hairstyle: "Peinado", haircolor: "Color de pelo", top: "Ropa", hat: "Sombreros", glasses: "Gafas", jewellery: "Joyas", extra: "Mascotas y gadgets", aura: "Aura", bg: "Fondos" };
  const DEFAULT = { skin: "skin2", eyes: "eye-brown", lashes: "lash-off", face: "face-none", hairstyle: "hs-short", haircolor: "hc-brown", top: "top-tshirt-white", hat: "hat-none", glasses: "gl-none", jewellery: "jw-none", extra: "ex-none", aura: "aura-none", bg: "bg-plain" };
  const LEVEL_XP = [0, 50, 120, 220, 350, 500, 700, 950, 1250, 1600, 2000, 2500];
  const LEVEL_NAMES = ["", "Aprendiz", "Aprendiz", "Talento", "Talento", "Pro", "Pro", "Estrella", "Estrella", "Leyenda", "Leyenda", "Leyenda+"];
  const ACTIVE_UNITS = [1, 2, 3, 9];
  const SKEY = "wpspa10session", MAXAGE = 90 * 60 * 1000;

  function getSession() {
    try {
      const s = JSON.parse(sessionStorage.getItem(SKEY));
      if (s && Date.now() - s.t < MAXAGE) return s;
      sessionStorage.removeItem(SKEY);
    } catch (e) {}
    return null;
  }
  function setSession(s) { s.t = Date.now(); try { sessionStorage.setItem(SKEY, JSON.stringify(s)); } catch (e) {} }
  function logout() { try { sessionStorage.removeItem(SKEY); } catch (e) {} }

  /* Warteschlange: Ergebnisse ohne Verbindung (ohne PIN!) auf dem Gerät merken und später senden */
  const QKEY = SKEY + "-queue";
  function qGet() { try { return JSON.parse(localStorage.getItem(QKEY)) || []; } catch (e) { return []; } }
  function qSet(a) { try { localStorage.setItem(QKEY, JSON.stringify(a)); } catch (e) {} }
  let flushing = false;
  async function flushQueue() {
    const s = getSession(); if (!s || flushing) return;
    const mine = qGet().filter(x => x.nr === s.nr); if (!mine.length) return;
    flushing = true;
    for (const it of mine) {
      const r = await api("result", Object.assign({ nr: s.nr, pin: s.pin }, it.data));
      if (!r.ok && (r.error === "network" || r.error === "server")) { setTimeout(flushQueue, 15000 + Math.random() * 30000); break; }
      qSet(qGet().filter(x => x.id !== it.id));
      if (r.ok && r.state) { const t = getSession(); if (t) { t.state = r.state; setSession(t); } }
    }
    flushing = false;
  }

  async function api(action, data) {
    if (!API_URL || API_URL.indexOf("/*") === 0) return { ok: false, error: "offline" };
    try {
      const r = await fetch(API_URL, { method: "POST", body: JSON.stringify(Object.assign({ action: action }, data)) });
      return await r.json();
    } catch (e) { return { ok: false, error: "network" }; }
  }
  /* Angefangene Runden für die Lehrkraft-Statistik: auf dem Gerät merken, beim nächsten Login mitschicken */
  const OKEY = SKEY + "-open";
  function openGet() { try { return JSON.parse(localStorage.getItem(OKEY)) || {}; } catch (e) { return {}; } }
  function openSet(o) { try { localStorage.setItem(OKEY, JSON.stringify(o)); } catch (e) {} }
  function trackOpen(game, rec) {
    const s = getSession(); if (!s) return;
    const o = openGet(), k = s.nr + "|" + game;
    if (rec) o[k] = Object.assign({ g: game, t: Date.now(), sent: (o[k] && o[k].id === rec.id && o[k].sent) || 0 }, rec); else delete o[k];
    Object.keys(o).forEach(x => { if (Date.now() - o[x].t > 21 * 864e5) delete o[x]; });
    openSet(o);
  }
  function openFor(nr) { const o = openGet(); return Object.keys(o).filter(k => k.indexOf(nr + "|") === 0 && o[k].n > o[k].sent).slice(0, 5).map(k => o[k]); }
  function openSent(list) { const o = openGet(); list.forEach(x => { const y = Object.keys(o).find(k => o[k].id === x.id && o[k].g === x.g); if (y) o[y].sent = x.n; }); openSet(o); }
  async function login(nr, pin) {
    const op = openFor(String(nr).trim());
    const r = await api("login", { nr: String(nr).trim(), pin: String(pin).trim(), stats: op });
    if (r.ok) openSent(op);
    if (r.ok) { setSession({ nr: String(nr).trim(), pin: String(pin).trim(), state: r.state }); flushQueue(); }
    return r;
  }
  async function setPin(newpin) {
    const s = getSession();
    if (!s) return { ok: false, error: "nologin" };
    const r = await api("setpin", { nr: s.nr, pin: s.pin, newpin: String(newpin).trim() });
    if (r.ok) { s.pin = String(newpin).trim(); s.state = r.state; setSession(s); }
    return r;
  }
  async function call(action, extra) {
    const s = getSession();
    if (!s) return { ok: false, error: "nologin" };
    const op = action === "login" ? openFor(s.nr) : [];
    const r = await api(action, Object.assign({ nr: s.nr, pin: s.pin }, op.length ? { stats: op } : {}, extra || {}));
    if (r.ok && op.length) openSent(op);
    if (r.ok && r.state) { s.state = r.state; setSession(s); }
    if (r.ok && action !== "result") flushQueue();
    if (r.error === "login" || r.error === "locked") logout();
    return r;
  }
  function errText(e) {
    return ({
      teacher: "Solo para el profesor. – Nur für die Lehrkraft.", city: "Ahora no se puede votar. – Die Namenswahl ist gerade geschlossen.", cityname: "2–20 letras, sin símbolos raros. – 2 bis 20 Zeichen, nur Buchstaben und Zahlen.",
      offline: "El login todavía no está listo. – Login ist noch nicht eingerichtet.",
      network: "No hay conexión. Inténtalo otra vez. – Keine Verbindung, versuch es nochmal.",
      login: "Número o PIN incorrecto. – Nummer oder PIN falsch.",
      locked: "Demasiados intentos. Espera 5 minutos. – Zu viele Fehlversuche, warte 5 Minuten.",
      coins: "No tienes suficientes monedas. – Nicht genug Münzen.",
      nologin: "Inicia sesión en la página principal. – Bitte auf der Startseite anmelden.",
      server: "Error del servidor. Inténtalo otra vez. – Serverfehler, versuch es nochmal.",
      weakpin: "Este PIN es demasiado fácil. Elige otro. – Diese PIN ist zu leicht zu erraten.",
      samepin: "Elige un PIN nuevo, no el antiguo. – Wähle eine neue PIN, nicht die alte.",
      pinmatch: "Los dos PIN no son iguales. – Die beiden PINs sind nicht gleich.",
      level: "Necesitas un nivel más alto. – Dafür brauchst du ein höheres Level.",
      stars: "Necesitas más estrellas. – Dafür brauchst du mehr Sterne.", adv: "Primero abre más puertas del calendario de Adviento. – Erst mehr Türchen im Adventskalender öffnen."
    })[e] || ("Error: " + e);
  }

  /* ----- Belohnungs-Effekte (nur Optik) ----- */
  function fxCss() {
    if (document.getElementById("e8fx")) return;
    const st = document.createElement("style"); st.id = "e8fx";
    st.textContent = `.e8coin{position:fixed;z-index:90;font-size:26px;pointer-events:none;animation:e8c 1.1s cubic-bezier(.3,.7,.4,1) forwards}
      @keyframes e8c{0%{transform:translate(0,0) scale(.4);opacity:0}20%{opacity:1;transform:translate(calc(var(--x)*.3),-40px) scale(1.2)}100%{transform:translate(var(--x),var(--y)) scale(.6);opacity:0}}
      .e8lv{position:fixed;inset:0;z-index:95;background:radial-gradient(circle at 50% 40%,rgba(255,210,58,.35),rgba(5,6,12,.92) 60%);display:flex;align-items:center;justify-content:center;padding:16px;animation:e8in .3s}
      .e8lv .c{max-width:520px;width:100%;text-align:center;color:#fff;font-family:inherit}
      .e8lv .n{font-size:96px;font-weight:900;line-height:1;color:#ffd23a;text-shadow:0 0 30px #ff9a2a,0 6px 0 #a05a00;animation:e8pop .7s cubic-bezier(.2,1.6,.4,1)}
      .e8lv .av{width:150px;height:150px;margin:10px auto;border-radius:50%;overflow:hidden;border:5px solid #ffd23a;box-shadow:0 0 40px #ffd23a}
      .e8lv .it{display:inline-block;width:86px;margin:5px;vertical-align:top;font-size:12px;font-weight:700}
      .e8lv .it div{width:86px;height:86px;border-radius:12px;overflow:hidden;border:2px solid #ffd23a}
      .e8lv button{font-size:22px;font-weight:900;padding:12px 34px;border-radius:12px;border:0;background:#ffd23a;color:#2a1600;margin-top:14px;cursor:pointer}
      .e8cf{position:fixed;width:10px;height:14px;top:35%;left:50%;z-index:96;pointer-events:none;border-radius:2px;animation:e8cf 1.6s ease-out forwards}
      @keyframes e8cf{to{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:0}}
      @keyframes e8pop{0%{transform:scale(.2)}100%{transform:scale(1)}} @keyframes e8in{from{opacity:0}}`;
    document.head.appendChild(st);
  }
  function rewardFx(box, earned) {
    fxCss();
    const el = box.querySelector(".e8earn"); if (!el) return;
    const t0 = performance.now(), dur = Math.min(1200, 300 + earned * 25);
    const tick = t => { const f = Math.min(1, (t - t0) / dur); el.textContent = Math.round(earned * f); if (f < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    if (!earned) return;
    const r = box.getBoundingClientRect(), n = Math.min(14, 4 + Math.round(earned / 5));
    for (let i = 0; i < n; i++) setTimeout(() => {
      const c = document.createElement("div"); c.className = "e8coin"; c.textContent = "🪙";
      c.style.left = (r.left + r.width / 2 - 13) + "px"; c.style.top = (r.top + 10) + "px";
      c.style.setProperty("--x", ((Math.random() * 2 - 1) * 160) + "px"); c.style.setProperty("--y", (-120 - Math.random() * 160) + "px");
      document.body.appendChild(c); setTimeout(() => c.remove(), 1200);
    }, i * 60);
  }
  function confettiFx(n) {
    const C = ["#ffd23a", "#ff4f8b", "#3ab0ff", "#3fd27a", "#ff8a2a", "#a05cf0"];
    for (let i = 0; i < n; i++) { const e = document.createElement("i"); e.className = "e8cf";
      e.style.cssText = `background:${C[i % 6]};--x:${(Math.random() * 2 - 1) * 48}vw;--y:${(Math.random() * 1.3 - .2) * 55}vh;--r:${Math.random() * 900}deg;left:${44 + Math.random() * 12}%`;
      document.body.appendChild(e); setTimeout(() => e.remove(), 1700); }
  }
  function levelUp(from, st) {
    fxCss();
    const lv = st.level, nu = CATALOG.filter(i => i.lvl && i.lvl > from && i.lvl <= lv && (!i.unit || ACTIVE_UNITS.indexOf(i.unit) >= 0));
    const d = document.createElement("div"); d.className = "e8lv";
    d.innerHTML = `<div class="c"><div style="font-size:18px;font-weight:800;letter-spacing:.2em">¡SUBES DE NIVEL!</div><div class="n">${lv}</div>
      <div style="font-size:24px;font-weight:900">${(LEVEL_NAMES[lv] || "Leyenda+").toUpperCase()}</div><div class="av">${avatarSVG(st.equipped)}</div>
      ${nu.length ? `<div style="font-weight:800;margin-top:6px">🔓 ¡Nuevo en la tienda! <span style="opacity:.7;font-weight:500">– Neu freigeschaltet:</span></div><div>${nu.slice(0, 6).map(i => `<span class="it"><div>${avatarSVG(Object.assign({}, st.equipped, { [i.slot]: i.id }))}</div>${i.name}</span>`).join("")}</div>` : ""}
      <button>¡GENIAL! ▶</button></div>`;
    document.body.appendChild(d); confettiFx(80); setTimeout(() => confettiFx(50), 500);
    d.querySelector("button").onclick = () => d.remove();
  }

  /* Ergebnis am Ende eines Spiels melden und anzeigen */
  function reportInto(elId, game, S, save) {
    const box = document.getElementById(elId);
    if (!box) return;
    if (!API_URL || API_URL.indexOf("/*") === 0) { box.style.display = "none"; return; }
    const se = getSession();
    const prevLevel = se && se.state ? se.state.level : 0;
    const prevStreakToday = se && se.state ? !!se.state.streakToday : true;
    const prevCoins = se && se.state ? se.state.coins : 0;
    const show = r => {
      if (r.queued) { box.innerHTML = "📡 Tu resultado está guardado en este aparato. Se envía automáticamente en un momento (o cuando inicies sesión otra vez). ¡Tus monedas están seguras!<div style='font-size:14px;opacity:.75'>Dein Ergebnis ist auf diesem Gerät gespeichert und wird gleich (oder beim nächsten Login) automatisch nachgeschickt. Deine Münzen gehen nicht verloren.</div>"; return; }
      let t = `<div style="font-size:30px;font-weight:900">+<span class="e8earn">0</span> 🪙</div>`;
      t += `<div>${"⭐".repeat(r.stars)}${"☆".repeat(3 - r.stars)} · Ahora tienes <b>${r.state.coins} 🪙</b>.</div>`;
      if (!r.first && !r.improved && !r.daily) t += `<div style="font-size:14px;opacity:.75">Ya lo jugaste: menos monedas. ¡Más estrellas = más monedas! – Wiederholung: weniger Münzen, mehr Sterne bringen mehr.</div>`;
      if (r.improved) t += `<div style="font-size:14px;opacity:.75">¡Nuevo récord! – Neuer Rekord!</div>`;
      if (r.review && !r.earned) t += `<div style="font-size:14px;opacity:.75">Monedas de la caja de errores solo 1 vez al día. – Münzen für die Fehler-Kiste gibt es nur 1x pro Tag.</div>`;
      if (r.daily && !r.earned) t += `<div style="font-size:14px;opacity:.75">Monedas diarias solo 1 vez al día. – Tagesmünzen gibt es nur 1x pro Tag.</div>`;
      if (r.perfectNew) t += `<div style="font-size:22px;font-weight:800;margin-top:6px">👑 ¡MAESTRO/A! Sin ningún error. – Ohne einen einzigen Fehler!</div>`;
      if ("streak" in r.state && !prevStreakToday && r.state.streak > 0) t += `<div style="font-size:20px;font-weight:800;margin-top:6px;color:#ff9a2a">🔥 ¡Racha de ${r.state.streak} día${r.state.streak > 1 ? "s" : ""}!</div><div style="font-size:14px;opacity:.75">Juega mañana otra vez para no perderla. – Spiel morgen wieder, sonst ist die Serie weg.</div>`;
      if (prevLevel && r.state.level > prevLevel) t += `<div style="font-size:22px;font-weight:800;margin-top:6px">🎉 ¡SUBES DE NIVEL! Nivel ${r.state.level}</div>`;
      if (r.retoNew) t += `<div style="font-size:20px;font-weight:800;margin-top:6px;color:#3fd27a">🏅 ¡Retos de la semana completados! +${(r.state.retos && r.state.retos.reward) || 60} 🪙</div><div style="font-size:14px;opacity:.75">Alle 3 Wochen-Aufgaben geschafft!</div>`;
      const wish = r.state.wish && byId[r.state.wish];
      if (wish && wish.price && prevCoins < wish.price && r.state.coins >= wish.price && r.state.owned.indexOf(wish.id) < 0) t += `<div style="font-size:20px;font-weight:800;margin-top:6px;color:#ffd23a">🎯 ¡Ya puedes comprar tu objetivo: ${wish.name}!</div><div style="font-size:14px;opacity:.75">Du hast genug Münzen für dein Ziel – ab in die Tienda!</div>`;
      box.innerHTML = t;
      rewardFx(box, r.earned);
      if (prevLevel && r.state.level > prevLevel) setTimeout(() => levelUp(prevLevel, r.state), 1300);
    };
    if (!se) { box.innerHTML = "🪙 Inicia sesión en la página principal para ganar monedas. <div style='font-size:14px;opacity:.75'>Melde dich auf der Startseite an, um Münzen zu sammeln.</div>"; return; }
    if (S.reportedResult) { show(S.reportedResult); return; }
    box.textContent = "Guardando tus monedas … 🪙";
    const data = { game: game, mistakes: S.mistakes, secs: S.end && S.start ? Math.round((S.end - S.start) / 1000) : 0, total: S.total || 0, wrong: S.wrongWords || [], fixed: S.fixedWords || [], hints: S.h || 0 };
    if (S.st && S.st.n) data.stat = { id: S.start, n: S.st.n, f: S.st.f, v: S.st.v, fw: S.st.fw, h: S.h || 0, s: Math.round((S.act || 0) / 1000), w: S.st.w };
    call("result", data).then(r => {
      if (r.ok) { S.reportedResult = r; save(); show(r); }
      else if (r.error === "network" || r.error === "server") { const q = qGet(); q.push({ id: Date.now() + "-" + Math.random().toString(36).slice(2), nr: se.nr, data: data }); qSet(q); S.reportedResult = { queued: true }; save(); show(S.reportedResult); setTimeout(flushQueue, 8000 + Math.random() * 20000); }
      else box.innerHTML = "⚠️ " + errText(r.error) + " <button onclick='location.reload()' style='font-size:16px'>Otra vez</button>";
    });
  }

  /* ---------- Avatar (Porträt) ---------- */
  let RID = 0;
  const byId = {}; CATALOG.forEach(i => byId[i.id] = i);
  function mix(a, b, t) {
    const p = x => [parseInt(x.slice(1, 3), 16), parseInt(x.slice(3, 5), 16), parseInt(x.slice(5, 7), 16)];
    const A = p(a), B = p(b);
    return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("");
  }
  const dk = (c, t) => mix(c, "#000000", t), lt = (c, t) => mix(c, "#ffffff", t);
  function starPts(cx, cy, r) {
    const p = [];
    for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * .45 : r; p.push((cx + rr * Math.cos(a)).toFixed(1) + "," + (cy + rr * Math.sin(a)).toFixed(1)); }
    return p.join(" ");
  }
  const tw = (x, y, r, col, delay, dur) => `<polygon points="${starPts(x, y, r)}" fill="${col}"><animate attributeName="opacity" values="1;.1;1" dur="${dur || 2.4}s" begin="${delay}s" repeatCount="indefinite"/></polygon>`;
  const anim = (attr, values, dur, begin) => `<animate attributeName="${attr}" values="${values}" dur="${dur}s" begin="${begin || 0}s" repeatCount="indefinite"/>`;
  const heart = (x, y, s, col) => `<path d="M${x} ${y + 4 * s} L${x - 5 * s} ${y - 1 * s} Q${x - 6 * s} ${y - 6 * s} ${x - 2.5 * s} ${y - 6 * s} Q${x} ${y - 6 * s} ${x} ${y - 3 * s} Q${x} ${y - 6 * s} ${x + 2.5 * s} ${y - 6 * s} Q${x + 6 * s} ${y - 6 * s} ${x + 5 * s} ${y - 1 * s} Z" fill="${col}"/>`;

  /* ----- Hintergründe ----- */
  function background(it, id) {
    const k = it.kind;
    if (k === "plain") return `<rect width="200" height="200" fill="${it.color}"/><circle cx="100" cy="86" r="82" fill="${dk(it.color, .05)}"/>`;
    if (k === "sunset") return `<defs><linearGradient id="${id}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a5a"/><stop offset=".55" stop-color="#ff6f91"/><stop offset="1" stop-color="#6b4ab5"/></linearGradient></defs><rect width="200" height="200" fill="url(#${id}bg)"/><circle cx="100" cy="120" r="50" fill="#ffd36e" opacity=".7"/>`;
    if (k === "london") return `<rect width="200" height="200" fill="#bcdcf4"/><rect x="10" y="40" width="26" height="160" fill="#c9ad78"/><path d="M8 40 L23 8 L38 40 Z" fill="#8a7350"/><circle cx="23" cy="62" r="9" fill="#fff" stroke="#6b5a3e" stroke-width="2"/><path d="M23 62 L23 56 M23 62 L27 64" stroke="#333" stroke-width="1.5"/><rect x="150" y="120" width="50" height="80" rx="6" fill="#c8312b"/><rect x="156" y="128" width="16" height="14" fill="#d8ecfa"/><rect x="178" y="128" width="16" height="14" fill="#d8ecfa"/>`;
    if (k === "beach") return `<rect width="200" height="200" fill="#9edcf7"/><circle cx="164" cy="34" r="18" fill="#ffd54d"/><rect y="118" width="200" height="34" fill="#3ea0e0"/><path d="M0 124 Q25 118 50 124 T100 124 T150 124 T200 124" stroke="#c9ecff" stroke-width="2.5" fill="none"/><rect y="150" width="200" height="50" fill="#f3d58f"/>`;
    if (k === "space") return `<rect width="200" height="200" fill="#121838"/><circle cx="164" cy="38" r="18" fill="#b07cff"/><ellipse cx="164" cy="38" rx="30" ry="7" fill="none" stroke="#e5d3ff" stroke-width="3"/>` + [[18, 20], [40, 70], [182, 110], [14, 150], [60, 18], [120, 14], [30, 110]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.8" fill="#fff"/>`).join("");
    if (k === "snow") return `<rect width="200" height="200" fill="#20365e"/><circle cx="160" cy="34" r="14" fill="#f4f1d8"/>` + Array.from({ length: 16 }, (_, i) => { const x = (i * 53) % 200, d = 4 + (i % 5); return `<circle cx="${x}" cy="-5" r="${1.5 + (i % 3)}" fill="#fff" opacity=".9">${anim("cy", "-5;205", d, -((i * .7) % d))}</circle>`; }).join("");
    if (k === "gold") return `<defs><radialGradient id="${id}bg" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#fff1b0"/><stop offset=".5" stop-color="#f2c230"/><stop offset="1" stop-color="#b8860b"/></radialGradient></defs><rect width="200" height="200" fill="url(#${id}bg)"/>` + [[20, 24, 8, 0], [176, 40, 7, .6], [26, 130, 6, 1.2], [180, 150, 8, .3], [150, 16, 5, 1.6], [50, 70, 4, .9]].map(s => tw(s[0], s[1], s[2], "#fff", s[3])).join("");
    if (k === "galaxy") return `<defs><radialGradient id="${id}bg" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#5a2a9a"/><stop offset=".6" stop-color="#1d1350"/><stop offset="1" stop-color="#080622"/></radialGradient></defs><rect width="200" height="200" fill="url(#${id}bg)"/>
      <ellipse cx="100" cy="90" rx="120" ry="30" fill="#ff6fd8" opacity=".18"><animateTransform attributeName="transform" type="rotate" values="0 100 90;360 100 90" dur="40s" repeatCount="indefinite"/></ellipse>
      <ellipse cx="100" cy="90" rx="110" ry="22" fill="#6fd8ff" opacity=".15"><animateTransform attributeName="transform" type="rotate" values="60 100 90;420 100 90" dur="55s" repeatCount="indefinite"/></ellipse>` +
      [[16, 20, 4, 0], [180, 30, 5, .7], [30, 120, 3, 1.4], [176, 140, 4, .2], [140, 12, 3, 1.1], [60, 40, 3, 1.8], [10, 80, 3, .5]].map(s => tw(s[0], s[1], s[2], "#fff", s[3])).join("") +
      `<line x1="0" y1="0" x2="14" y2="7" stroke="#fff" stroke-width="2" stroke-linecap="round"><animateTransform attributeName="transform" type="translate" values="-20 10;220 120" dur="3.5s" repeatCount="indefinite"/></line>`;
    if (k === "corvey") return `<rect width="200" height="200" fill="#a9d4f2"/><rect y="150" width="200" height="50" fill="#7fae5e"/>
      <g fill="#d9c7a0" stroke="#a8916a" stroke-width="1"><rect x="40" y="70" width="120" height="90"/><rect x="48" y="36" width="34" height="124"/><rect x="118" y="36" width="34" height="124"/></g>
      <path d="M46 36 L65 4 L84 36 Z M116 36 L135 4 L154 36 Z" fill="#5f6f78"/><path d="M38 70 L100 50 L162 70 Z" fill="#6c7b84"/>
      <g fill="#4a4036">${[56, 70, 126, 140].map(x => `<rect x="${x}" y="52" width="6" height="12" rx="3"/><rect x="${x}" y="84" width="6" height="12" rx="3"/>`).join("")}<path d="M88 160 L88 128 Q100 114 112 128 L112 160 Z"/><rect x="92" y="84" width="16" height="22" rx="8"/></g>
      <rect x="0" y="186" width="200" height="14" fill="#6a9a4e"/><text x="196" y="196" font-family="Arial" font-size="8" fill="#fff" text-anchor="end" opacity=".85">Corvey</text>`;
    if (k === "weser") return `<rect width="200" height="200" fill="#bfe2f6"/><circle cx="34" cy="30" r="14" fill="#ffe27a"/>
      <path d="M0 110 Q40 70 80 96 Q120 60 160 90 Q185 78 200 88 L200 140 L0 140 Z" fill="#6c9a58"/><path d="M0 124 Q60 100 120 118 Q160 104 200 114 L200 140 L0 140 Z" fill="#5a8a48"/>
      <path d="M0 140 L200 140 L200 200 L0 200 Z" fill="#4a8ac0"/><path d="M0 150 Q50 144 100 150 T200 150 M0 166 Q50 160 100 166 T200 166" stroke="#a9d6f2" stroke-width="2" fill="none"/>
      <g><path d="M120 150 L170 150 L162 160 L128 160 Z" fill="#f4f1ea"/><rect x="132" y="140" width="24" height="10" fill="#d23b3b"/><rect x="136" y="143" width="5" height="4" fill="#cfe8ff"/><rect x="146" y="143" width="5" height="4" fill="#cfe8ff"/><animateTransform attributeName="transform" type="translate" values="-160 0;120 0" dur="18s" repeatCount="indefinite"/></g>
      <text x="196" y="196" font-family="Arial" font-size="8" fill="#fff" text-anchor="end" opacity=".85">Weser</text>`;
    if (k === "underwater") return `<defs><linearGradient id="${id}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fb6e0"/><stop offset="1" stop-color="#0b3f6e"/></linearGradient></defs><rect width="200" height="200" fill="url(#${id}bg)"/>
      <path d="M0 186 Q30 176 60 186 T120 186 T200 186 L200 200 L0 200 Z" fill="#e8d08a"/><path d="M20 190 C14 160 30 150 22 130 M30 190 C38 166 26 156 34 140" stroke="#3fa86a" stroke-width="4" fill="none" stroke-linecap="round"/>
      <g><path d="M150 60 Q160 52 172 60 Q160 68 150 60 Z M172 60 L180 54 L180 66 Z" fill="#ff9a3a"/><circle cx="156" cy="59" r="1.4" fill="#222"/><animateTransform attributeName="transform" type="translate" values="40 0;-200 10" dur="14s" repeatCount="indefinite"/></g>` +
      Array.from({ length: 9 }, (_, i) => `<circle cx="${12 + i * 22}" cy="210" r="${2 + i % 3}" fill="none" stroke="#d8f4ff" stroke-width="1.2" opacity=".8">${anim("cy", "210;-10", 5 + i % 4, -i * .8)}</circle>`).join("");
    if (k === "disco") return `<rect width="200" height="200" fill="#160d2a"/>` +
      [["#ff3fa4", 0], ["#3fd2ff", 1], ["#ffe13f", 2], ["#7cff6b", 3]].map((c, i) => `<path d="M100 0 L${20 + i * 50} 200 L${60 + i * 50} 200 Z" fill="${c[0]}" opacity=".35">${anim("opacity", ".05;.45;.05", 1.6, c[1] * .4)}<animateTransform attributeName="transform" type="rotate" values="-25 100 0;25 100 0;-25 100 0" dur="${4 + i}s" repeatCount="indefinite"/></path>`).join("") +
      `<circle cx="100" cy="10" r="12" fill="#c9ced6" stroke="#fff" stroke-width="1"/><path d="M88 10 H112 M100 -2 V22 M91 3 L109 17 M109 3 L91 17" stroke="#8a90a0" stroke-width=".8"/>`;
    if (k === "volcano") return `<defs><linearGradient id="${id}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0f12"/><stop offset="1" stop-color="#7a1e10"/></linearGradient></defs><rect width="200" height="200" fill="url(#${id}bg)"/>
      <path d="M-10 200 L70 60 L130 60 L210 200 Z" fill="#2b2220"/><path d="M70 60 Q100 48 130 60 L118 80 Q100 70 82 80 Z" fill="#ff7a1a">${anim("fill", "#ff7a1a;#ffd23a;#ff7a1a", 1.2)}</path>
      <path d="M96 62 C90 100 110 120 100 200 M86 70 C80 110 70 150 60 200" stroke="#ff6a1a" stroke-width="5" fill="none" opacity=".9">${anim("opacity", ".5;1;.5", 1.4)}</path>` +
      Array.from({ length: 6 }, (_, i) => `<circle cx="${92 + i * 3}" cy="60" r="3" fill="#ffb03a">${anim("cy", "60;-10", 1.8 + i * .3, -i * .4)}${anim("cx", `${92 + i * 3};${60 + i * 16}`, 1.8 + i * .3, -i * .4)}</circle>`).join("");
    if (k === "code") return `<rect width="200" height="200" fill="#061208"/>` + Array.from({ length: 12 }, (_, i) => `<text x="${6 + i * 17}" y="0" font-family="monospace" font-size="11" fill="#3dff6a" opacity="${.35 + (i % 3) * .2}" writing-mode="tb">${["1010", "0110", "1101", "0011", "1001", "0101"][i % 6]}10<animate attributeName="y" values="-60;220" dur="${2.5 + (i % 4) * .7}s" begin="-${(i * .6) % 3}s" repeatCount="indefinite"/></text>`).join("");
    if (k === "fireworks") return `<rect width="200" height="200" fill="#0d1030"/><path d="M0 180 L30 160 L50 172 L80 150 L110 168 L140 146 L170 166 L200 156 L200 200 L0 200 Z" fill="#1a1d3a"/>` +
      [[45, 50, "#ff4f8b", 0], [150, 40, "#ffd23a", .9], [100, 80, "#4fd1ff", 1.7]].map(f => `<g transform="translate(${f[0]} ${f[1]})">` + Array.from({ length: 10 }, (_, j) => { const a = j * 36 * Math.PI / 180; return `<line x1="0" y1="0" x2="${(Math.cos(a) * 26).toFixed(1)}" y2="${(Math.sin(a) * 26).toFixed(1)}" stroke="${f[2]}" stroke-width="2.4" stroke-linecap="round" opacity="0">${anim("opacity", "0;1;0;0", 2.6, f[3])}<animateTransform attributeName="transform" type="scale" values="0.1;1;1.2;1.2" dur="2.6s" begin="${f[3]}s" repeatCount="indefinite"/></line>`; }).join("") + `</g>`).join("");
    if (k === "aurora") return `<defs><linearGradient id="${id}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06122a"/><stop offset="1" stop-color="#123a4a"/></linearGradient></defs><rect width="200" height="200" fill="url(#${id}bg)"/>` +
      [["#4fffb0", 40, 0], ["#7c6bff", 60, 1], ["#3fd2ff", 80, 2]].map(a => `<path d="M-20 ${a[1]} Q40 ${a[1] - 30} 100 ${a[1]} T220 ${a[1]}" stroke="${a[0]}" stroke-width="22" fill="none" opacity=".35" stroke-linecap="round">${anim("d", `M-20 ${a[1]} Q40 ${a[1] - 30} 100 ${a[1]} T220 ${a[1]};M-20 ${a[1] + 10} Q40 ${a[1] + 20} 100 ${a[1] - 10} T220 ${a[1] + 6};M-20 ${a[1]} Q40 ${a[1] - 30} 100 ${a[1]} T220 ${a[1]}`, 7 + a[2], a[2])}${anim("opacity", ".2;.5;.2", 5, a[2])}</path>`).join("") +
      `<path d="M0 200 L0 170 L20 150 L40 168 L60 140 L80 166 L100 150 L130 172 L150 146 L175 170 L200 156 L200 200 Z" fill="#0a1a22"/>` + [[20, 20], [170, 16], [120, 30], [60, 12]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.4" fill="#fff"/>`).join("");

    if (k === "nyc") return `<rect width="200" height="200" fill="#16204a"/><circle cx="164" cy="30" r="12" fill="#f4f1d8"/>` +
      [[0,110,30],[28,80,26],[52,120,20],[70,40,26],[96,96,24],[118,70,22],[140,110,26],[164,86,36]].map((b,i) => `<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${200-b[1]}" fill="${i%2?"#222c55":"#1c2650"}"/>` + Array.from({length:8},(_,j)=>`<rect x="${b[0]+4+(j%2)*(b[2]/2-2)}" y="${b[1]+8+Math.floor(j/2)*14}" width="4" height="6" fill="#ffd96a" opacity="${(i+j)%3?.9:.3}">${(i+j)%4===0?anim("opacity",".2;1;.2",3+(j%3),j*.4):""}</rect>`).join("")).join("") +
      `<path d="M80 40 L83 10 L86 40 Z" fill="#2a3466"/><text x="196" y="196" font-family="Arial" font-size="8" fill="#fff" text-anchor="end" opacity=".8">New York</text>`;
    if (k === "schoolbus") return `<rect width="200" height="200" fill="#bfe2f6"/><rect y="150" width="200" height="50" fill="#7a8a96"/><g><rect x="20" y="96" width="180" height="62" rx="8" fill="#f6c21a" stroke="#c8900a" stroke-width="2"/><rect x="20" y="132" width="180" height="5" fill="#222"/>${[34,62,90,118,146,174].map(x=>`<rect x="${x}" y="104" width="22" height="20" rx="2" fill="#cfe8ff"/>`).join("")}<circle cx="50" cy="160" r="12" fill="#222"/><circle cx="166" cy="160" r="12" fill="#222"/><text x="110" y="150" font-family="Arial Black,Arial" font-size="10" fill="#222" text-anchor="middle">SCHOOL BUS</text></g>`;
    if (k === "niagara") return `<defs><linearGradient id="${id}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8f4"/><stop offset="1" stop-color="#e6f6ff"/></linearGradient></defs><rect width="200" height="200" fill="url(#${id}bg)"/>
      <path d="M0 70 Q60 60 200 74 L200 90 L0 90 Z" fill="#5a8a48"/><rect x="0" y="86" width="200" height="70" fill="#4aa8d8"/>` +
      Array.from({length:12},(_,i)=>`<rect x="${i*17}" y="86" width="9" height="70" fill="#e8f8ff" opacity=".7">${anim("y","80;92;80",.8+(i%3)*.2,-i*.1)}</rect>`).join("") +
      `<rect y="150" width="200" height="50" fill="#e8f8ff" opacity=".85"/><ellipse cx="100" cy="150" rx="120" ry="14" fill="#fff" opacity=".8">${anim("ry","10;16;10",1.4)}</ellipse>
      <path d="M30 40 A60 60 0 0 1 170 40" stroke="#ff8fb1" stroke-width="3" fill="none" opacity=".5"/><path d="M34 44 A56 56 0 0 1 166 44" stroke="#ffd23a" stroke-width="3" fill="none" opacity=".5"/><path d="M38 48 A52 52 0 0 1 162 48" stroke="#7ad0ff" stroke-width="3" fill="none" opacity=".5"/>
      <text x="196" y="196" font-family="Arial" font-size="8" fill="#3a6a8a" text-anchor="end">Niagara Falls</text>`;
    if (k === "amish") return `<rect width="200" height="200" fill="#cfe8f4"/><path d="M0 120 Q60 100 120 116 Q160 106 200 112 L200 200 L0 200 Z" fill="#9ac06a"/>
      ${[130,146,162,178].map(y=>`<path d="M0 ${y} Q100 ${y-8} 200 ${y}" stroke="#8aae5a" stroke-width="3" fill="none"/>`).join("")}
      <rect x="140" y="70" width="50" height="50" fill="#b8342a"/><path d="M134 72 L165 46 L196 72 Z" fill="#6a2a22"/><path d="M155 120 L155 94 L175 94 L175 120 Z" fill="#7a2a22"/><path d="M155 94 L175 120 M175 94 L155 120" stroke="#f4f1ea" stroke-width="2"/>
      <rect x="20" y="78" width="10" height="44" fill="#d9d0c0"/><path d="M14 80 L25 60 L36 80 Z" fill="#8a8a8a"/>
      <g><g transform="translate(-70 0)"><rect x="40" y="140" width="34" height="22" rx="3" fill="#222"/><rect x="40" y="136" width="34" height="6" rx="3" fill="#333"/><circle cx="46" cy="166" r="7" fill="none" stroke="#333" stroke-width="2"/><circle cx="70" cy="166" r="7" fill="none" stroke="#333" stroke-width="2"/><path d="M74 152 L88 152" stroke="#5a3a1e" stroke-width="2"/><ellipse cx="96" cy="150" rx="12" ry="7" fill="#6a4222"/><path d="M104 146 L112 136 L114 144 Z" fill="#6a4222"/><path d="M88 156 L86 170 M94 156 L94 170 M100 156 L102 170 M106 156 L104 170" stroke="#6a4222" stroke-width="2.5"/></g><animateTransform attributeName="transform" type="translate" values="-60 0;220 0" dur="20s" repeatCount="indefinite"/></g>
      <text x="196" y="196" font-family="Arial" font-size="8" fill="#3a5a2a" text-anchor="end">Amish Country</text>`;
    if (k === "goldengate") return `<defs><linearGradient id="${id}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb37a"/><stop offset="1" stop-color="#7ab8e0"/></linearGradient></defs><rect width="200" height="200" fill="url(#${id}bg)"/><rect y="130" width="200" height="70" fill="#3a78a8"/>
      <g fill="#c0392b"><rect x="40" y="30" width="10" height="130"/><rect x="150" y="30" width="10" height="130"/><rect x="36" y="56" width="18" height="5"/><rect x="146" y="56" width="18" height="5"/><rect x="36" y="86" width="18" height="5"/><rect x="146" y="86" width="18" height="5"/><rect x="0" y="118" width="200" height="8"/></g>
      <path d="M-10 60 Q45 120 45 32 Q100 118 155 32 Q155 120 210 60" stroke="#c0392b" stroke-width="3" fill="none"/>${Array.from({length:18},(_,i)=>{const x=6+i*11;return `<line x1="${x}" y1="118" x2="${x}" y2="${x<45?118-(45-x)*1.2:x<155?40+Math.abs(100-x)*1.3:118-(x-155)*1.2}" stroke="#c0392b" stroke-width="1"/>`}).join("")}
      <g opacity=".75"><ellipse cx="0" cy="128" rx="90" ry="14" fill="#fff"/><ellipse cx="60" cy="122" rx="70" ry="10" fill="#fff"/><animateTransform attributeName="transform" type="translate" values="-60 0;220 0" dur="16s" repeatCount="indefinite"/></g>
      <text x="196" y="196" font-family="Arial" font-size="8" fill="#fff" text-anchor="end">Golden Gate Bridge</text>`;
    if (k === "walkoffame") return `<rect width="200" height="200" fill="#5a4a5a"/>${[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<rect x="${c*50}" y="${r*50}" width="49" height="49" fill="${(r+c)%2?"#4a3a4a":"#544454"}"/>`).join("")).join("")}
      ${[[34,150],[166,150]].map(p=>`<polygon points="${starPts(p[0],p[1],32)}" fill="#f29ab0" stroke="#d4af37" stroke-width="3"/><circle cx="${p[0]}" cy="${p[1]-1}" r="9" fill="#d4af37"/><text x="${p[0]}" y="${p[1]+2}" font-family="Georgia,serif" font-size="6" font-weight="700" fill="#3a2a1a" text-anchor="middle">STAR</text>`).join("")}
      ${tw(30,30,6,"#fff6c0",0)}${tw(172,40,5,"#fff6c0",.8)}<text x="196" y="196" font-family="Arial" font-size="8" fill="#fff" text-anchor="end">Walk of Fame</text>`;
    if (k === "steamboat") return `<rect width="200" height="200" fill="#f2c28a"/><circle cx="40" cy="50" r="22" fill="#ffe08a"/><rect y="130" width="200" height="70" fill="#7a6a4a"/><path d="M0 140 Q50 134 100 140 T200 140" stroke="#a89878" stroke-width="2" fill="none"/>
      <g><path d="M60 128 L180 128 L172 142 L68 142 Z" fill="#f4f1ea" stroke="#8a2a22" stroke-width="2"/><rect x="80" y="104" width="80" height="24" fill="#f4f1ea" stroke="#8a2a22" stroke-width="2"/><rect x="96" y="88" width="48" height="16" fill="#f4f1ea" stroke="#8a2a22" stroke-width="2"/>${[86,100,114,128,142].map(x=>`<rect x="${x}" y="110" width="8" height="10" fill="#4a6a8a"/>`).join("")}<rect x="104" y="60" width="7" height="28" fill="#222"/><rect x="128" y="60" width="7" height="28" fill="#222"/>
      <circle cx="176" cy="128" r="16" fill="none" stroke="#b8342a" stroke-width="4"/><g stroke="#b8342a" stroke-width="2.5"><line x1="176" y1="112" x2="176" y2="144"/><line x1="160" y1="128" x2="192" y2="128"/><animateTransform attributeName="transform" type="rotate" values="0 176 128;360 176 128" dur="3s" repeatCount="indefinite"/></g>
      <circle cx="108" cy="54" r="6" fill="#bbb" opacity=".7">${anim("cy","54;20",2)}${anim("opacity",".7;0",2)}</circle><circle cx="132" cy="54" r="6" fill="#bbb" opacity=".7">${anim("cy","54;20",2,1)}${anim("opacity",".7;0",2,1)}</circle></g>
      <text x="196" y="196" font-family="Arial" font-size="8" fill="#fff" text-anchor="end">Mississippi</text>`;
    if (k === "racetrack") return `<rect width="200" height="200" fill="#6a9a4a"/><rect y="40" width="200" height="40" fill="#3a3a3e"/><rect y="40" width="200" height="4" fill="#fff"/><rect y="76" width="200" height="4" fill="#fff"/>${[0,1,2,3,4,5,6,7,8,9].map(i=>`<rect x="${i*20}" y="20" width="10" height="10" fill="#111"/><rect x="${i*20+10}" y="20" width="10" height="10" fill="#fff"/><rect x="${i*20}" y="30" width="10" height="10" fill="#fff"/><rect x="${i*20+10}" y="30" width="10" height="10" fill="#111"/>`).join("")}
      ${[["#d23b3b",50,1.6,0],["#2f5fd0",64,1.9,.5]].map(c=>`<g><rect x="0" y="${c[1]-6}" width="34" height="12" rx="5" fill="${c[0]}"/><rect x="10" y="${c[1]-9}" width="12" height="6" rx="2" fill="#cfe8ff"/><text x="16" y="${c[1]+4}" font-family="Arial Black" font-size="8" fill="#fff">24</text><animateTransform attributeName="transform" type="translate" values="-40 0;240 0" dur="${c[2]}s" begin="${c[3]}s" repeatCount="indefinite"/></g>`).join("")}
      <rect y="84" width="200" height="40" fill="#8a8a8a"/>${Array.from({length:20},(_,i)=>`<circle cx="${5+i*10}" cy="${96+(i%2)*10}" r="4" fill="${["#ff4f8b","#ffd23a","#3ab0ff","#fff"][i%4]}"/>`).join("")}<text x="196" y="196" font-family="Arial" font-size="8" fill="#fff" text-anchor="end">Speedway</text>`;
    return `<rect width="200" height="200" fill="#e7ecf4"/>`;
  }

  /* ----- Aura (hinter der Figur) ----- */
  function auraSVG(it, id) {
    switch (it.kind) {
      case "hearts": return Array.from({ length: 7 }, (_, i) => `<g opacity="0">${heart(20 + i * 27, 200, 1.4 + (i % 3) * .3, ["#ff4f8b", "#ff8fb1", "#e0336f"][i % 3])}${anim("opacity", "0;1;0", 4 + i % 3, -i * .7)}<animateTransform attributeName="transform" type="translate" values="0 0;0 -200" dur="${4 + i % 3}s" begin="-${i * .7}s" repeatCount="indefinite"/></g>`).join("");
      case "sparkle": return [[30, 40], [170, 36], [24, 110], [178, 120], [60, 16], [140, 14], [40, 160], [160, 166]].map((p, i) => tw(p[0], p[1], 5 + i % 3, i % 2 ? "#fff7b0" : "#ffffff", i * .3, 1.6)).join("");
      case "gold": return `<defs><radialGradient id="${id}au" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe37a" stop-opacity=".95"/><stop offset=".6" stop-color="#f2c230" stop-opacity=".45"/><stop offset="1" stop-color="#f2c230" stop-opacity="0"/></radialGradient></defs><circle cx="100" cy="100" r="96" fill="url(#${id}au)">${anim("r", "86;100;86", 2.4)}</circle>`;
      case "fire": return `<g opacity=".9">` + [40, 70, 100, 130, 160].map((x, i) => `<path d="M${x - 18} 200 Q${x - 22} ${120 - (i % 2) * 20} ${x} ${70 - (i % 3) * 15} Q${x + 22} ${120 - (i % 2) * 20} ${x + 18} 200 Z" fill="${["#ff5a1a", "#ff9a1a", "#ffd23a"][i % 3]}" opacity=".75">${anim("opacity", ".5;.9;.5", 1 + i * .15)}<animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 2;0 0" dur="${.9 + i * .1}s" repeatCount="indefinite"/></path>`).join("") + `</g>`;
      case "lightning": return [[34, 20, 0], [158, 30, .6], [26, 110, 1.1], [170, 116, .3]].map(b => `<path d="M${b[0]} ${b[1]} l10 0 l-8 18 l10 0 l-18 26 l5 -19 l-9 0 Z" fill="#fff36a" stroke="#ffe000" stroke-width="1" opacity="0">${anim("opacity", "0;1;0;1;0;0;0", 1.8, b[2])}</path>`).join("") + `<circle cx="100" cy="100" r="92" fill="none" stroke="#9fe8ff" stroke-width="3" opacity="0">${anim("opacity", "0;.6;0;0", 1.8)}</circle>`;
    }
    return "";
  }

  /* ----- Haare ----- */
  /* Kopftuch: verdeckt die Haare, Farbe steckt im Teil selbst */
  function scarfShapes(c) {
    const d = dk(c, .22), l = lt(c, .22);
    return {
      back: `<path d="M-40 -12 C-46 -73 46 -73 40 -12 C42 16 50 40 54 60 C30 74 -30 74 -54 60 C-50 40 -42 16 -40 -12 Z" fill="${d}"/>`,
      front: `<path fill-rule="evenodd" d="M-40 -8 C-46 -77 46 -77 40 -8 C41 14 38 30 30 42 C42 48 50 56 52 66 C28 82 -28 82 -52 66 C-50 56 -42 48 -30 42 C-38 30 -41 14 -40 -8 Z M-29 -8 C-31 -34 -18 -43 0 -43 C18 -43 31 -34 29 -8 C28 12 20 28 9 35 C4 38 -4 38 -9 35 C-20 28 -28 12 -29 -8 Z" fill="${c}"/>` +
        `<path d="M-24 40 C-8 54 16 54 40 48 M-34 50 C-12 64 18 64 44 57 M-33 -20 C-28 -46 -12 -52 2 -52" stroke="${d}" stroke-width="1.6" fill="none" opacity=".7" stroke-linecap="round"/><path d="M10 -53 C22 -50 30 -41 33 -27" stroke="${l}" stroke-width="2.4" fill="none" opacity=".7" stroke-linecap="round"/>`
    };
  }
  function hairShapes(style, F, hd, hl) {
    const strands = d => `<path d="${d}" stroke="${hd}" stroke-width="1" opacity=".45" fill="none"/>`;
    const back = {
      long: `<path d="M-38 -12 C-46 -62 46 -62 38 -12 C40 20 46 50 48 80 C20 90 -20 90 -48 80 C-46 50 -40 20 -38 -12 Z" ${F}/>` + strands("M-30 20 C-32 45 -36 62 -40 76 M30 20 C32 45 36 62 40 76 M-24 30 C-26 50 -28 66 -30 80"),
      bob: `<path d="M-39 -12 C-46 -60 46 -60 39 -12 C40 8 42 22 42 32 C30 38 -30 38 -42 32 C-42 22 -40 8 -39 -12 Z" ${F}/>`,
      ponytail: `<path d="M24 -44 C56 -40 60 -4 52 36 C50 48 42 54 38 50 C44 22 42 -12 22 -32 Z" ${F}/>`,
      bun: `<circle cx="2" cy="-60" r="17" ${F}/>` + strands("M-10 -66 C-4 -72 8 -72 14 -64"),
      curly: [[-34, -30], [-38, -4], [-36, 20], [34, -30], [38, -4], [36, 20], [-22, -52], [0, -58], [22, -52]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="15" ${F}/>`).join(""),
      braids: [-34, 34].map(x => Array.from({ length: 6 }, (_, i) => `<ellipse cx="${x + (x < 0 ? -2 : 2)}" cy="${8 + i * 11}" rx="7.5" ry="7" ${F} stroke="${hd}" stroke-width=".8" stroke-opacity=".5"/>`).join("")).join("")
    };
    const side = tight => `<path d="M-37 ${tight ? -4 : 6} C-44 -50 -6 -64 14 -60 C38 -54 44 -30 37 ${tight ? -4 : 6} C35 -16 28 -34 10 -38 C-4 -28 -22 -24 -37 ${tight ? -4 : 6} Z" ${F}/>` + strands("M8 -56 C-4 -46 -18 -36 -28 -18 M14 -54 C4 -42 -6 -36 -16 -30 M20 -52 C30 -42 34 -30 35 -16") + `<path d="M-6 -56 C6 -60 18 -58 26 -50" stroke="${hl}" stroke-width="2.2" opacity=".5" fill="none"/>`;
    const front = {
      short: `<path d="M-36 -6 C-42 -50 -12 -64 6 -60 C32 -58 44 -38 37 -6 C36 -22 30 -32 20 -36 C10 -30 -10 -30 -22 -38 C-30 -30 -34 -20 -36 -6 Z" ${F}/>` + strands("M-20 -46 C-10 -40 4 -40 14 -46 M-28 -36 C-20 -30 -10 -32 -4 -36") + `<path d="M-14 -54 C-4 -58 8 -58 18 -54" stroke="${hl}" stroke-width="2" opacity=".5" fill="none"/>`,
      buzz: `<path d="M-34 -12 C-36 -48 -12 -56 0 -56 C12 -56 36 -48 34 -12 C30 -30 18 -38 0 -38 C-18 -38 -30 -30 -34 -12 Z" ${F} opacity=".92"/>`,
      curly: [[-26, -40], [-12, -48], [4, -50], [20, -46], [30, -34], [-34, -20], [34, -18]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="11" ${F}/>`).join("") + [[-20, -44], [0, -50], [22, -42]].map(p => `<path d="M${p[0] - 5} ${p[1]} q5 -5 10 0" stroke="${hd}" stroke-width="1.2" fill="none" opacity=".6"/>`).join(""),
      bob: `<path d="M-37 -2 C-42 -54 42 -54 37 -2 C36 -16 32 -24 26 -27 L-26 -27 C-32 -24 -36 -16 -37 -2 Z" ${F}/>` + strands("M-18 -27 L-16 -48 M-4 -27 L-3 -50 M10 -27 L9 -50 M22 -27 L20 -46") + `<path d="M-14 -46 C-2 -50 10 -50 20 -46" stroke="${hl}" stroke-width="2" opacity=".5" fill="none"/>`,
      long: side(false), ponytail: side(true), bun: side(true), braids: side(true)
    };
    return { back: back[style] || "", front: front[style] || "" };
  }
  function hairDefs(hcIt, id) {
    const hc = hcIt.color;
    switch (hcIt.fx) {
      case "rainbow": return `<linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="1" spreadMethod="reflect"><stop offset="0" stop-color="#ff5a7a"/><stop offset=".2" stop-color="#ffa53a"/><stop offset=".4" stop-color="#ffe14a"/><stop offset=".6" stop-color="#4fd17a"/><stop offset=".8" stop-color="#4aa8ff"/><stop offset="1" stop-color="#a66bff"/><animateTransform attributeName="gradientTransform" type="translate" values="0 0;1 1" dur="4s" repeatCount="indefinite"/></linearGradient>`;
      case "split": return `<linearGradient id="${id}h" x1="0" x2="1"><stop offset=".5" stop-color="#e66aa8"/><stop offset=".5" stop-color="#3a78d8"/></linearGradient>`;
      case "fire": return `<linearGradient id="${id}h" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd23a"><animate attributeName="offset" values="0;.15;0" dur="1.1s" repeatCount="indefinite"/></stop><stop offset=".5" stop-color="#ff7a1a"/><stop offset="1" stop-color="#d4231a"/></linearGradient>`;
      case "galaxy": return `<linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b1f5e"/><stop offset=".5" stop-color="#5a2ca0"/><stop offset="1" stop-color="#d0459e"/></linearGradient>`;
      case "neon": return `<linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9ffff4"/><stop offset="1" stop-color="#14c4d8"/></linearGradient><filter id="${id}glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>`;
    }
    return `<linearGradient id="${id}h" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${lt(hc, .22)}"/><stop offset=".45" stop-color="${hc}"/><stop offset="1" stop-color="${dk(hc, .35)}"/></linearGradient>`;
  }
  function hairExtras(hcIt, style) {
    if (hcIt.fx === "galaxy") return [[-20, -48, 3, 0], [10, -54, 2.5, .8], [26, -38, 2.5, 1.4], [-30, -28, 2, .4], [0, -42, 2, 1.9]].concat(style === "long" ? [[-40, 30, 3, .6], [42, 50, 2.5, 1.2]] : []).map(s => tw(s[0], s[1], s[2], "#fff", s[3], 1.8)).join("");
    if (hcIt.fx === "fire") return [[-22, -56], [0, -64], [22, -56]].map((p, i) => `<path d="M${p[0] - 7} ${p[1] + 8} Q${p[0] - 6} ${p[1] - 6} ${p[0]} ${p[1] - 14} Q${p[0] + 6} ${p[1] - 6} ${p[0] + 7} ${p[1] + 8} Z" fill="${i === 1 ? "#ffd23a" : "#ff7a1a"}" opacity=".9"><animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 1;0 0" dur="${.7 + i * .15}s" repeatCount="indefinite"/>${anim("opacity", ".6;1;.6", .9 + i * .2)}</path>`).join("");
    return "";
  }

  /* ----- Gesicht ----- */
  function face(sk, eyeIt, lashes, browC, id) {
    const skd = dk(sk, .22), lip = mix(sk, "#b4405a", .45), lipd = mix(sk, "#7a2238", .5);
    let s = `<ellipse cx="-34" cy="-1" rx="5.5" ry="9" fill="${sk}"/><ellipse cx="34" cy="-1" rx="5.5" ry="9" fill="${dk(sk, .08)}"/><path d="M-35 -5 q-2 4 0 8 M35 -5 q2 4 0 8" stroke="${skd}" stroke-width="1.2" fill="none" opacity=".6"/>`;
    s += `<path d="M-34 -10 C-36 -42 -20 -54 0 -54 C20 -54 36 -42 34 -10 C33 10 25 28 12 37 C6 41 -6 41 -12 37 C-25 28 -33 10 -34 -10 Z" fill="url(#${id}sk)"/>`;
    s += `<ellipse cx="-20" cy="12" rx="10" ry="6" fill="url(#${id}bl)"/><ellipse cx="20" cy="12" rx="10" ry="6" fill="url(#${id}bl)"/>`;
    s += `<path d="M-14 33 C-6 38 6 38 14 33" stroke="${skd}" stroke-width="1" fill="none" opacity=".35"/>`;
    const kind = eyeIt.kind || "normal";
    if (kind === "galaxy") s += `<defs><radialGradient id="${id}gx"><stop offset="0" stop-color="#ff7ad8"/><stop offset=".6" stop-color="#7a3cd0"/><stop offset="1" stop-color="#1b1f5e"/></radialGradient></defs>`;
    if (kind === "glow") s += `<defs><filter id="${id}eg" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.5"/></filter></defs>`;
    for (const x of [-13, 13]) {
      const d = x < 0 ? -1 : 1, eyeP = `M${x - 8.5} -5 Q${x} -11.5 ${x + 8.5} -5 Q${x} -0.5 ${x - 8.5} -5 Z`;
      let iris = eyeIt.color;
      if (kind === "hetero") iris = x < 0 ? "#3c7fc4" : "#4f8a4a";
      s += `<path d="${eyeP}" fill="#fbf7f3"/><clipPath id="${id}e${d}"><path d="${eyeP}"/></clipPath><g clip-path="url(#${id}e${d})">`;
      if (kind === "galaxy") s += `<circle cx="${x}" cy="-5.5" r="4.8" fill="url(#${id}gx)"/><circle cx="${x - 1.5}" cy="-4" r=".6" fill="#fff"/><circle cx="${x + 1.8}" cy="-6.5" r=".5" fill="#fff"/><circle cx="${x + .5}" cy="-3.5" r=".4" fill="#fff"/>`;
      else if (kind === "cat") s += `<circle cx="${x}" cy="-5.5" r="4.8" fill="#d8c42a"/><circle cx="${x}" cy="-5.5" r="4.8" fill="none" stroke="#7a6a10" stroke-width=".8"/><ellipse cx="${x}" cy="-5.5" rx="1" ry="4" fill="#120d0a"/>`;
      else if (kind === "glow") s += `<circle cx="${x}" cy="-5.5" r="4.8" fill="#3ff0ff"/><circle cx="${x}" cy="-5.5" r="2" fill="#e8ffff"/>`;
      else s += `<circle cx="${x}" cy="-5.5" r="4.6" fill="${iris}"/><circle cx="${x}" cy="-5.5" r="4.6" fill="none" stroke="#000" stroke-opacity=".35" stroke-width=".8"/><circle cx="${x}" cy="-5.5" r="2.1" fill="#120d0a"/>`;
      s += `<circle cx="${x + 1.6}" cy="-7.2" r="1.2" fill="#fff"/></g>`;
      if (kind === "glow") s += `<circle cx="${x}" cy="-5.5" r="6" fill="#3ff0ff" filter="url(#${id}eg)" opacity=".7">${anim("opacity", ".3;.9;.3", 1.6)}</circle>`;
      s += `<path d="M${x - 9} -4.6 Q${x} -12.5 ${x + 9} -4.6" stroke="#2a1d16" stroke-width="${lashes ? 2.2 : 1.5}" fill="none" stroke-linecap="round"/>`;
      if (lashes) s += `<path d="M${x + d * 8.5} -5 l${d * 3.2} -2.6 M${x + d * 6} -8.2 l${d * 2.2} -2.5" stroke="#2a1d16" stroke-width="1.2" stroke-linecap="round"/>`;
      s += `<path d="M${x - 6} -1.8 Q${x} 0.6 ${x + 6} -1.8" stroke="${skd}" stroke-width=".8" fill="none" opacity=".5"/>`;
      s += `<path d="M${d * 22} -15 Q${d * 14} -21.5 ${d * 5} -17.5 Q${d * 14} -18.5 ${d * 22} -13.5 Z" fill="${browC}" stroke="${browC}" stroke-width="1.2" stroke-linejoin="round"/>`;
    }
    s += `<path d="M-1.5 -4 C-2 4 -3.5 8 -5.5 10.5 C-3 13 3 13 5.5 10.5" stroke="${skd}" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".8"/><path d="M-3 11.5 q1.2 1 2.4 0 M0.6 11.5 q1.2 1 2.4 0" stroke="${skd}" stroke-width="1" fill="none" opacity=".7"/>`;
    s += `<path d="M-10.5 20.5 Q-5 17.6 0 19.6 Q5 17.6 10.5 20.5 Q0 22.8 -10.5 20.5 Z" fill="${lipd}"/><path d="M-10 20.8 Q0 29 10 20.8 Q0 23.6 -10 20.8 Z" fill="${lip}"/><path d="M-3 24.6 Q0 25.6 3 24.6" stroke="#fff" stroke-width=".9" opacity=".35" fill="none"/>`;
    s += `<path d="M-11 20 q-1.5 .6 -2.2 -.6 M11 20 q1.5 .6 2.2 -.6" stroke="${skd}" stroke-width="1" fill="none" opacity=".7"/>`;
    return s;
  }
  function facePaint(it, sk) {
    switch (it.kind) {
      case "freckles": return [[-22, 6], [-18, 9], [-25, 10], [-15, 5], [-21, 13], [22, 6], [18, 9], [25, 10], [15, 5], [21, 13], [-4, 4], [4, 4]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r=".9" fill="${dk(sk, .35)}" opacity=".7"/>`).join("");
      case "star": return `<polygon points="${starPts(-20, 12, 6)}" fill="#ffd23f" stroke="#e0a91c" stroke-width=".8"/>`;
      case "glitter": return [[-22, 10, 2.6, 0], [-16, 15, 2, .5], [-26, 15, 1.8, 1], [22, 10, 2.6, .3], [16, 15, 2, .8], [26, 15, 1.8, 1.3]].map((g, i) => tw(g[0], g[1], g[2], ["#ff8fd8", "#8fe3ff", "#fff3a0"][i % 3], g[3], 1.4)).join("");
      case "tiger": return `<g fill="#e8731a" opacity=".9"><path d="M-33 2 L-20 6 L-33 9 Z M-32 12 L-21 14 L-31 18 Z M33 2 L20 6 L33 9 Z M32 12 L21 14 L31 18 Z M-6 -40 L0 -30 L6 -40 L0 -36 Z"/></g><path d="M-3 9 Q0 12 3 9" stroke="#2a1d16" stroke-width="1.5" fill="none"/>`;
      case "mask": return `<path d="M-30 -10 Q-26 -20 -13 -15 Q-4 -12 0 -9 Q4 -12 13 -15 Q26 -20 30 -10 Q30 2 18 2 Q6 2 0 -2 Q-6 2 -18 2 Q-30 2 -30 -10 Z M-21 -5 Q-13 -11 -5 -5 Q-13 0 -21 -5 Z M5 -5 Q13 -11 21 -5 Q13 0 5 -5 Z" fill="#6b2fb5" fill-rule="evenodd" stroke="#3e1a6e" stroke-width="1"/>`;
      case "cyborg": return `<path d="M2 -52 C20 -52 34 -40 34 -12 C33 6 28 20 20 30 L6 30 L6 8 Q2 0 2 -10 Z" fill="#9aa6b5" opacity=".95"/><path d="M6 -40 L26 -40 M6 -24 L32 -24 M10 16 L24 16" stroke="#6a7686" stroke-width="1.2"/><circle cx="10" cy="-44" r="1.4" fill="#6a7686"/><circle cx="28" cy="10" r="1.4" fill="#6a7686"/><circle cx="13" cy="-5.5" r="7" fill="#2a2f38"/><circle cx="13" cy="-5.5" r="3.6" fill="#ff2a3a">${anim("opacity", ".4;1;.4", 1.2)}</circle><circle cx="13" cy="-5.5" r="1.2" fill="#fff"/>`;
    }
    return "";
  }
  function jewellery(it) {
    if (it.kind === "studs") return `<circle cx="-34" cy="9" r="2.6" fill="#f2c230" stroke="#b8860b" stroke-width=".8"/><circle cx="34" cy="9" r="2.6" fill="#f2c230" stroke="#b8860b" stroke-width=".8"/>`;
    if (it.kind === "hoops") return `<circle cx="-35" cy="14" r="6" fill="none" stroke="#e0b03a" stroke-width="1.8"/><circle cx="35" cy="14" r="6" fill="none" stroke="#e0b03a" stroke-width="1.8"/>`;
    return "";
  }

  /* ----- Brillen ----- */
  function glassesSVG(it, id) {
    const k = it.kind;
    if (k === "fiesta") return `<path d="M-27 -14 L-1 -14 L-3 2 Q-14 8 -25 2 Z" fill="rgba(255,79,139,.25)" stroke="#ff4f8b" stroke-width="3" stroke-linejoin="round"/><path d="M27 -14 L1 -14 L3 2 Q14 8 25 2 Z" fill="rgba(58,176,255,.25)" stroke="#3ab0ff" stroke-width="3" stroke-linejoin="round"/><path d="M-1 -9 L1 -9 M-27 -12 L-35 -10 M27 -12 L35 -10" stroke="#ffd23a" stroke-width="2.5"/><g><circle cx="-30" cy="-20" r="2" fill="#ffd23a"/><circle cx="30" cy="-22" r="2" fill="#3fd27a"/><path d="M-22 -22 l2 -4 M24 -24 l-3 -3" stroke="#a05cf0" stroke-width="2" stroke-linecap="round"/></g>`;
    if (k === "frame") {
      /* Brillen-Baukasten: linkes Glas zeichnen, rechtes gespiegelt. it.shape, it.color (Fassung, "carey" = Schildpatt), it.metal, it.tint */
      const sh = it.shape, met = it.metal || "#c9a24a";
      let defs = "", fc = it.color || "#1d1d22";
      if (fc === "carey") {
        defs += `<pattern id="${id}cy" width="9" height="7" patternUnits="userSpaceOnUse"><rect width="9" height="7" fill="#4a2410"/><ellipse cx="2" cy="2" rx="2.6" ry="1.6" fill="#9a5a1c"/><ellipse cx="6.5" cy="5" rx="2" ry="1.3" fill="#c07a2a" opacity=".8"/><circle cx="7" cy="1.4" r="1" fill="#2a1206"/></pattern>`;
        fc = `url(#${id}cy)`;
      }
      const tint = it.tint || "rgba(255,255,255,.14)";
      let lensFill = tint;
      if (it.tint === "mirror") { defs += `<linearGradient id="${id}mr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7ad9"/><stop offset=".5" stop-color="#7ad0ff"/><stop offset="1" stop-color="#b6ff7a"/></linearGradient>`; lensFill = `url(#${id}mr)`; }
      let L = "", mid = `<path d="M-3 -8 Q0 -10.5 3 -8" stroke="${it.thinBridge ? met : fc}" stroke-width="2" fill="none"/>`;
      const shine = (x, y) => `<path d="M${x} ${y} l4 -2" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>`;
      if (sh === "browline") {
        L = `<path d="M-25 -10 L-3 -10 Q-3 3 -14 3 Q-26 3 -25 -10 Z" fill="${lensFill}"/><path d="M-25 -9 Q-26 3 -14 3 Q-3 3 -3 -9" stroke="${met}" stroke-width="1.3" fill="none"/>` +
          `<path d="M-28 -16.5 Q-15 -16.5 -3 -14 L-3 -8 Q-14 -10.5 -25 -6 Q-28 -10 -28 -16.5 Z" fill="${fc}" stroke="${it.edge || "#2a1408"}" stroke-width=".6"/><path d="M-25.5 -12.6 l2 -1.1 l2 1.1 l-2 1.1 Z" fill="${met}"/>` + shine(-20, -3);
        mid = `<path d="M-3 -9 Q0 -11 3 -9" stroke="${met}" stroke-width="1.6" fill="none"/><path d="M-3 -12.5 L3 -12.5" stroke="${met}" stroke-width="1.2"/>`;
      } else if (sh === "cateye") {
        L = `<path d="M-28 -16 Q-16 -12 -3 -11 Q-2 2 -13 3 Q-24 3 -25 -6 Q-26 -11 -28 -16 Z" fill="${lensFill}" stroke="${fc}" stroke-width="2.8" stroke-linejoin="round"/>` + shine(-19, -3);
      } else if (sh === "aviator") {
        L = `<path d="M-25 -12 Q-14 -14.5 -3 -11 Q-2 -2 -8 3 Q-14 7 -20 3 Q-26 -2 -25 -12 Z" fill="${lensFill}" stroke="${met}" stroke-width="1.4" stroke-linejoin="round"/>` + shine(-19, -2);
        mid = `<path d="M-3 -12 Q0 -13 3 -12 M-2.5 -8 Q0 -10 2.5 -8" stroke="${met}" stroke-width="1.3" fill="none"/>`;
      } else if (sh === "round") {
        L = `<circle cx="-13" cy="-5" r="10.5" fill="${lensFill}" stroke="${it.thin ? met : fc}" stroke-width="${it.thin ? 1.4 : 2.8}"/>` + shine(-19, -2);
        if (it.thin) mid = `<path d="M-3 -8 Q0 -11 3 -8" stroke="${met}" stroke-width="1.4" fill="none"/>`;
      } else if (sh === "rect") {
        L = `<rect x="-26" y="-13.5" width="23" height="15.5" rx="2.5" fill="${lensFill}" stroke="${fc}" stroke-width="${it.thick || 3.4}"/>` + shine(-21, -2);
      } else if (sh === "hex") {
        L = `<polygon points="-2.5,-5 -7.8,-14.2 -18.2,-14.2 -23.5,-5 -18.2,4.2 -7.8,4.2" fill="${lensFill}" stroke="${met}" stroke-width="1.5" stroke-linejoin="round"/>` + shine(-18, -2);
        mid = `<path d="M-2.5 -6 L2.5 -6" stroke="${met}" stroke-width="1.4"/>`;
      } else if (sh === "sport") {
        return `<defs>${defs}</defs><path d="M-31 -14 Q0 -18 31 -14 L29 -1 Q17 6 4 0 Q0 -3 -4 0 Q-17 6 -29 -1 Z" fill="${lensFill}" stroke="${fc}" stroke-width="2"/><path d="M-31 -12 L-34 -9 M31 -12 L34 -9" stroke="${fc}" stroke-width="2.4"/><path d="M-24 -10 l10 -2 M8 -11 l6 -1" stroke="#fff" stroke-width="1.6" opacity=".6" stroke-linecap="round"/>`;
      }
      const temple = `<path d="M${sh === "cateye" ? -27 : -25} -9 L-34 -9" stroke="${sh === "aviator" || sh === "hex" || it.thin ? met : fc}" stroke-width="2.2"/>`;
      return (defs ? `<defs>${defs}</defs>` : "") + L + temple + `<g transform="scale(-1 1)">${L}${temple}</g>` + mid;
    }
    if (k === "round") return `<circle cx="-13" cy="-5" r="10" fill="rgba(255,255,255,.12)" stroke="#2b2b2b" stroke-width="2"/><circle cx="13" cy="-5" r="10" fill="rgba(255,255,255,.12)" stroke="#2b2b2b" stroke-width="2"/><path d="M-3 -6 Q0 -9 3 -6 M-23 -6 L-34 -8 M23 -6 L34 -8" stroke="#2b2b2b" stroke-width="2" fill="none"/>`;
    if (k === "square") return `<rect x="-24" y="-13" width="20" height="15" rx="3" fill="rgba(255,255,255,.12)" stroke="#1f2c4a" stroke-width="2.4"/><rect x="4" y="-13" width="20" height="15" rx="3" fill="rgba(255,255,255,.12)" stroke="#1f2c4a" stroke-width="2.4"/><path d="M-4 -8 L4 -8 M-24 -9 L-34 -9 M24 -9 L34 -9" stroke="#1f2c4a" stroke-width="2.4"/>`;
    if (k === "sun") return `<path d="M-25 -12 L-2 -12 Q-1 3 -14 4 Q-26 3 -25 -12 Z" fill="#14141a"/><path d="M25 -12 L2 -12 Q1 3 14 4 Q26 3 25 -12 Z" fill="#14141a"/><path d="M-2 -10 L2 -10 M-25 -11 L-34 -9 M25 -11 L34 -9" stroke="#14141a" stroke-width="2.2"/><path d="M-21 -8 L-15 -8 M7 -8 L13 -8" stroke="#fff" stroke-width="1.6" opacity=".45" stroke-linecap="round"/>`;
    if (k === "heart") return [-13, 13].map(x => `<path d="M${x} 5 L${x - 10} -5 Q${x - 12} -14 ${x - 5} -14 Q${x} -14 ${x} -9 Q${x} -14 ${x + 5} -14 Q${x + 12} -14 ${x + 10} -5 Z" fill="#ff4f8b" fill-opacity=".85" stroke="#b0144f" stroke-width="1.5"/>`).join("") + `<path d="M-3 -9 L3 -9 M-23 -8 L-34 -8 M23 -8 L34 -8" stroke="#b0144f" stroke-width="1.5"/>`;
    if (k === "star") return [-13, 13].map(x => `<polygon points="${starPts(x, -5, 13)}" fill="#ffd23f" fill-opacity=".9" stroke="#c99a00" stroke-width="1.4"/>`).join("") + `<path d="M-3 -6 L3 -6 M-24 -7 L-34 -8 M24 -7 L34 -8" stroke="#c99a00" stroke-width="1.6"/>`;
    if (k === "3d") return `<rect x="-26" y="-13" width="24" height="15" rx="2" fill="#ff3a3a" fill-opacity=".75" stroke="#f4f1ea" stroke-width="2.4"/><rect x="2" y="-13" width="24" height="15" rx="2" fill="#3ab0ff" fill-opacity=".75" stroke="#f4f1ea" stroke-width="2.4"/><path d="M-2 -8 L2 -8 M-26 -9 L-34 -9 M26 -9 L34 -9" stroke="#f4f1ea" stroke-width="2.4"/>`;
    if (k === "monocle") return `<circle cx="13" cy="-5" r="10" fill="rgba(255,255,255,.18)" stroke="#d9a520" stroke-width="2.2"/><path d="M22 0 Q30 20 26 40" stroke="#d9a520" stroke-width="1.2" fill="none"/>`;
    if (k === "pixel") return `<g fill="#111">${[[-27, -12, 26, 4], [-25, -8, 22, 4], [-23, -4, 6, 4], [-13, -4, 8, 4], [1, -12, 26, 4], [3, -8, 22, 4], [5, -4, 6, 4], [15, -4, 8, 4], [-3, -12, 6, 4], [-34, -12, 8, 3], [26, -12, 8, 3]].map(r => `<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}"/>`).join("")}</g><rect x="-21" y="-8" width="4" height="4" fill="#fff"/><rect x="7" y="-8" width="4" height="4" fill="#fff"/>`;
    if (k === "vr") return `<rect x="-32" y="-18" width="64" height="24" rx="8" fill="#2a2d36"/><rect x="-28" y="-14" width="56" height="16" rx="5" fill="#3a6fd8">${anim("fill", "#3a6fd8;#8a3cd0;#3a6fd8", 3)}</rect><path d="M-32 -8 L-40 -10 M32 -8 L40 -10" stroke="#2a2d36" stroke-width="4"/><circle cx="20" cy="-8" r="2" fill="#4cff9a"/>`;
    if (k === "visor") return `<defs><linearGradient id="${id}vz" x1="0" x2="1"><stop offset="0" stop-color="#ff2a8a"/><stop offset=".5" stop-color="#3ff0ff"/><stop offset="1" stop-color="#ff2a8a"/></linearGradient><clipPath id="${id}vc"><path d="M-36 -14 Q0 -22 36 -14 L34 2 Q0 -4 -34 2 Z"/></clipPath></defs><path d="M-36 -14 Q0 -22 36 -14 L34 2 Q0 -4 -34 2 Z" fill="url(#${id}vz)" opacity=".85" stroke="#1a1d24" stroke-width="2"/><g clip-path="url(#${id}vc)"><rect x="-40" y="-22" width="6" height="30" fill="#fff" opacity=".8">${anim("x", "-40;40;-40", 2)}</rect></g>`;
    return "";
  }

  /* ----- Hüte ----- */
  function hatSVG(it, id) {
    const hc = it.color || "#2f5fb3", hcd = dk(hc, .25);
    switch (it.kind) {
      case "flornb": return `<g transform="translate(-30 -40)">${[0,1,2,3,4,5].map(i=>`<ellipse cx="0" cy="-9" rx="4.5" ry="9" fill="#d6203a" transform="rotate(${i*60})"/>`).join("")}${[0,1,2,3,4,5].map(i=>`<ellipse cx="0" cy="-6" rx="2.6" ry="6" fill="#ff4a5a" transform="rotate(${i*60+30})"/>`).join("")}<circle r="3.4" fill="#ffd23a"/><circle cx="1.5" cy="-1" r="1.1" fill="#3a8a2a"/></g>`;
      case "reno": return `<path d="M-40 -34 C-40 -64 40 -64 40 -34" stroke="#5a3a1a" stroke-width="5" fill="none"/><g fill="none" stroke="${hc}" stroke-width="6" stroke-linecap="round"><path d="M-30 -52 L-40 -82 M-36 -70 L-54 -78 M-38 -78 L-30 -92"/><path d="M30 -52 L40 -82 M36 -70 L54 -78 M38 -78 L30 -92"/></g><ellipse cx="-36" cy="-48" rx="7" ry="4" fill="#c98a5a" transform="rotate(-30 -36 -48)"/><ellipse cx="36" cy="-48" rx="7" ry="4" fill="#c98a5a" transform="rotate(30 36 -48)"/>`;
      case "capback": return `<path d="M-38 -24 C-38 -66 38 -66 38 -24 Z" fill="${hc}"/><path d="M-36 -30 C-48 -32 -58 -28 -62 -20 C-54 -22 -44 -22 -36 -24 Z" fill="${hcd}"/><path d="M-10 -26 Q0 -32 10 -26" stroke="${hcd}" stroke-width="3" fill="none"/><circle cx="0" cy="-64" r="2.5" fill="${hcd}"/><path d="M-14 -52 L14 -52" stroke="#ff6a2a" stroke-width="5"/><text x="0" y="-41" font-family="Arial Black,Arial" font-size="8" fill="#fff" text-anchor="middle">SK8</text>`;
      case "sombrero": return `<ellipse cx="0" cy="-30" rx="74" ry="16" fill="${hc}" stroke="${hcd}" stroke-width="2"/><path d="M-26 -32 C-26 -80 26 -80 26 -32 Z" fill="${hc}" stroke="${hcd}" stroke-width="2"/><path d="M-26 -40 L26 -40 L26 -34 L-26 -34 Z" fill="#c8102e"/><path d="M-24 -37 l6 -3 l6 3 l6 -3 l6 3 l6 -3 l6 3 l6 -3 l6 3" stroke="#2a8a3a" stroke-width="2" fill="none"/><path d="M-70 -30 Q0 -12 70 -30" stroke="#c8102e" stroke-width="2.5" fill="none"/><g fill="#2a8a3a"><circle cx="-56" cy="-28" r="2.4"/><circle cx="-36" cy="-24" r="2.4"/><circle cx="36" cy="-24" r="2.4"/><circle cx="56" cy="-28" r="2.4"/></g>`;
      case "cap": return `<path d="M-38 -24 C-38 -66 38 -66 38 -24 Z" fill="${hc}"/><path d="M-40 -24 C-20 -30 20 -30 52 -22 C40 -14 10 -16 -40 -20 Z" fill="${hcd}"/><path d="M0 -64 L0 -26 M-20 -56 C-14 -40 -14 -32 -16 -26" stroke="${hcd}" stroke-width="1.2" fill="none"/><circle cx="0" cy="-64" r="2.5" fill="${hcd}"/><path d="M-30 -40 C-24 -54 -12 -60 0 -60" stroke="#fff" stroke-width="2" opacity=".2" fill="none"/>`;
      case "beanie": return `<path d="M-38 -24 C-38 -78 38 -78 38 -24 Z" fill="${hc}"/><rect x="-40" y="-32" width="80" height="14" rx="6" fill="${hcd}"/>` + Array.from({ length: 13 }, (_, i) => `<path d="M${-36 + i * 6} -30 l0 10" stroke="${dk(hc, .4)}" stroke-width="1.2"/>`).join("") + `<circle cx="0" cy="-74" r="8" fill="#f4f1ea"/>`;
      case "bow": return `<path d="M22 -50 L8 -60 L10 -40 Z M22 -50 L36 -62 L36 -40 Z" fill="${hc}" stroke="${dk(hc, .3)}" stroke-width="1.2"/><circle cx="22" cy="-50" r="4" fill="${dk(hc, .15)}"/>`;
      case "santa": return `<path d="M-38 -30 C-34 -70 20 -82 44 -50 C50 -40 52 -30 48 -22 C42 -40 30 -52 18 -54 C10 -48 -20 -40 -38 -30 Z" fill="${hc}"/><circle cx="50" cy="-20" r="7" fill="#f4f1ea"/><rect x="-42" y="-34" width="84" height="13" rx="6.5" fill="#f4f1ea"/>`;
      case "bunny": return `<path d="M-18 -46 C-28 -72 -26 -92 -16 -92 C-6 -92 -6 -72 -10 -48 Z M18 -46 C28 -72 26 -92 16 -92 C6 -92 6 -72 10 -48 Z" fill="#f4f1ea" stroke="#d8d2c6" stroke-width="1.2"/><path d="M-16 -52 C-21 -70 -20 -85 -16 -85 C-12 -85 -12 -70 -12 -54 Z M16 -52 C21 -70 20 -85 16 -85 C12 -85 12 -70 12 -54 Z" fill="#ffb3c7"/><path d="M-36 -36 C-30 -56 30 -56 36 -36" stroke="#f4f1ea" stroke-width="4" fill="none"/>`;
      case "catears": return `<path d="M-36 -36 C-30 -56 30 -56 36 -36" stroke="#2a2b30" stroke-width="4" fill="none"/><path d="M-34 -40 L-30 -70 L-12 -52 Z M34 -40 L30 -70 L12 -52 Z" fill="#2a2b30"/><path d="M-30 -45 L-28 -62 L-18 -52 Z M30 -45 L28 -62 L18 -52 Z" fill="#ff9ec0"/>`;
      case "flowers": return `<path d="M-36 -36 C-30 -56 30 -56 36 -36" stroke="#5a9a4a" stroke-width="3" fill="none"/>` + [[-32, -40, "#ff8fb1"], [-20, -50, "#ffd54d"], [-6, -55, "#ffffff"], [8, -55, "#ff8fb1"], [22, -50, "#b48cff"], [33, -40, "#ffd54d"]].map(f => [0, 72, 144, 216, 288].map(a => `<circle cx="${(f[0] + 3.6 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(f[1] + 3.6 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="3.2" fill="${f[2]}"/>`).join("") + `<circle cx="${f[0]}" cy="${f[1]}" r="2" fill="#e8a020"/>`).join("");
      case "detective": return `<path d="M-38 -26 C-36 -60 36 -60 38 -26 Z" fill="${hc}"/><path d="M-44 -24 Q0 -36 44 -24 Q0 -18 -44 -24 Z" fill="${dk(hc, .15)}"/><rect x="-37" y="-32" width="74" height="7" fill="#3e3326"/><path d="M-30 -40 L-26 -54 M-14 -40 L-12 -58 M2 -40 L2 -59 M18 -40 L16 -57 M32 -40 L28 -52" stroke="${dk(hc, .25)}" stroke-width="1" opacity=".6"/>`;
      case "birrete": return `<path d="M-30 -36 L-30 -50 Q0 -42 30 -50 L30 -36 Q0 -28 -30 -36 Z" fill="${hc}"/><path d="M-52 -52 L0 -66 L52 -52 L0 -38 Z" fill="${hc}" stroke="${dk(hc, .4)}" stroke-width="1"/><circle cx="0" cy="-52" r="2.6" fill="#f2c230"/><path d="M0 -52 L34 -46 L36 -24" stroke="#f2c230" stroke-width="2.2" fill="none"/><path d="M33 -26 l3 10 l3 -10 Z" fill="#f2c230"/><text x="0" y="-46" font-family="Arial Black,Arial" font-size="6" fill="#f2c230" text-anchor="middle" transform="skewX(-20) translate(-17 0)">${it.l2 || "2029"}</text>`;
      case "crown": return `<path d="M-24 -42 L-26 -66 L-13 -54 L0 -70 L13 -54 L26 -66 L24 -42 Z" fill="#f2c230" stroke="#b8860b" stroke-width="1.5"/><rect x="-25" y="-46" width="50" height="6" rx="2" fill="#e0a91c" stroke="#b8860b" stroke-width="1"/><circle cx="0" cy="-54" r="3.5" fill="#d92b4b"/><circle cx="-15" cy="-49" r="2.4" fill="#3a7bd5"/><circle cx="15" cy="-49" r="2.4" fill="#3fae5a"/>${tw(-30, -70, 5, "#fff6c0", 0)}${tw(32, -62, 4, "#fff6c0", 1.1)}`;
      case "party": return `<path d="M-10 -46 L8 -84 L24 -48 Z" fill="#ff4f8b"/><path d="M-6 -56 L20 -60 M-2 -66 L16 -70 M2 -76 L12 -78" stroke="#ffd23a" stroke-width="3"/><circle cx="8" cy="-86" r="5" fill="#3ab0ff"/>`;
      case "chef": return `<rect x="-26" y="-50" width="52" height="16" rx="3" fill="#fbfbf8" stroke="#ddd" stroke-width="1"/><path d="M-28 -48 C-44 -56 -36 -78 -18 -72 C-14 -86 14 -86 18 -72 C36 -78 44 -56 28 -48 Z" fill="#fbfbf8" stroke="#ddd" stroke-width="1"/>`;
      case "devil": return `<path d="M-26 -44 C-34 -56 -34 -68 -26 -76 C-26 -64 -20 -56 -14 -50 Z M26 -44 C34 -56 34 -68 26 -76 C26 -64 20 -56 14 -50 Z" fill="#d4231a" stroke="#8a1010" stroke-width="1"/>`;
      case "pirate": return `<path d="M-46 -30 C-40 -60 -20 -70 0 -58 C20 -70 40 -60 46 -30 Q0 -40 -46 -30 Z" fill="#1d1d22"/><path d="M-46 -30 Q0 -40 46 -30" stroke="#d9a520" stroke-width="2.5" fill="none"/><circle cx="0" cy="-48" r="6" fill="#f4f1ea"/><circle cx="-2" cy="-49" r="1.2" fill="#1d1d22"/><circle cx="2" cy="-49" r="1.2" fill="#1d1d22"/><path d="M-6 -40 L6 -36 M6 -40 L-6 -36" stroke="#f4f1ea" stroke-width="1.6"/>`;
      case "viking": return `<path d="M-38 -26 C-38 -70 38 -70 38 -26 Z" fill="#9aa6b5"/><path d="M-38 -28 L38 -28 M0 -66 L0 -28" stroke="#6a7686" stroke-width="4"/><path d="M-36 -38 C-56 -44 -60 -66 -50 -82 C-48 -66 -42 -54 -32 -50 Z M36 -38 C56 -44 60 -66 50 -82 C48 -66 42 -54 32 -50 Z" fill="#f2ead8" stroke="#c9bfa6" stroke-width="1.2"/>${[-28, -14, 14, 28].map(x => `<circle cx="${x}" cy="-28" r="1.8" fill="#4a5462"/>`).join("")}`;
      case "propeller": return `<path d="M-38 -24 C-38 -66 38 -66 38 -24 Z" fill="#3ab0ff"/><path d="M-38 -24 C-38 -66 0 -66 0 -24 Z" fill="#ff4f8b"/><path d="M-40 -24 C-20 -30 20 -30 52 -22 C40 -14 10 -16 -40 -20 Z" fill="#2a8ad0"/><rect x="-1.5" y="-74" width="3" height="10" fill="#666"/><ellipse cx="0" cy="-75" rx="22" ry="3.5" fill="#ffd23a" stroke="#c99a00" stroke-width="1">${anim("rx", "22;3;22", .35)}</ellipse><circle cx="0" cy="-75" r="2.5" fill="#d23b3b"/>`;
      case "wizard": return `<path d="M-46 -30 Q0 -42 46 -30 Q0 -22 -46 -30 Z" fill="#3e2a7a"/><path d="M-30 -34 C-20 -56 -6 -76 14 -88 C10 -72 22 -56 30 -34 Z" fill="#5a3cb0"/><path d="M-28 -38 Q0 -46 28 -38" stroke="#ffd23a" stroke-width="3" fill="none"/>${tw(-6, -60, 5, "#ffd23a", 0, 2)}${tw(12, -72, 4, "#fff", .7, 2)}${tw(14, -48, 3.5, "#ffd23a", 1.3, 2)}<path d="M-14 -74 a6 6 0 1 0 6 8 a4.5 4.5 0 1 1 -6 -8 Z" fill="#ffe680"/>`;
      case "unicorn": return `<defs><linearGradient id="${id}un" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffb3e6"/><stop offset=".5" stop-color="#b3e6ff"/><stop offset="1" stop-color="#fff3a0"/></linearGradient></defs><path d="M-36 -36 C-30 -56 30 -56 36 -36" stroke="#f4f1ea" stroke-width="4" fill="none"/><path d="M-8 -50 L4 -88 L12 -50 Z" fill="url(#${id}un)" stroke="#e0b0d8" stroke-width="1"/><path d="M-6 -60 L10 -64 M-4 -70 L9 -73 M-1 -79 L7 -81" stroke="#fff" stroke-width="1.5"/>${tw(16, -84, 4, "#fff", 0, 1.6)}${tw(-10, -86, 3, "#ffe680", .8, 1.6)}<path d="M-30 -44 l-6 -6 l8 0 Z M30 -44 l6 -6 l-8 0 Z" fill="#ff9ec0"/>`;
      case "halo": return `<g><ellipse cx="0" cy="-68" rx="28" ry="7" fill="none" stroke="#ffe37a" stroke-width="7" opacity=".35"/><ellipse cx="0" cy="-68" rx="28" ry="7" fill="none" stroke="#ffd23a" stroke-width="3.5"/><animateTransform attributeName="transform" type="translate" values="0 0;0 -5;0 0" dur="2.2s" repeatCount="indefinite"/></g>`;
      case "liberty": return `<path d="M-36 -36 C-30 -52 30 -52 36 -36 L34 -28 C20 -40 -20 -40 -34 -28 Z" fill="#6fb59a" stroke="#3f7a62" stroke-width="1.2"/>` + [-60,-40,-20,0,20,40,60].map(a=>{const r=a*Math.PI/180,x=Math.sin(r)*30,y=-44-Math.cos(r)*6;return `<path d="M${(x-4).toFixed(1)} ${y.toFixed(1)} L${(x+Math.sin(r)*26).toFixed(1)} ${(y-Math.cos(r)*26).toFixed(1)} L${(x+4).toFixed(1)} ${y.toFixed(1)} Z" fill="#7cc4a8" stroke="#3f7a62" stroke-width="1"/>`}).join("") + [-20,-7,7,20].map(x=>`<rect x="${x-3}" y="-42" width="6" height="5" fill="#cfeee0"/>`).join("");
      case "football": return `<path d="M-42 -4 C-46 -60 46 -64 42 -4 L36 6 L-36 6 Z" fill="#7a2a8a"/><path d="M0 -64 L0 6" stroke="#f2c230" stroke-width="5"/><path d="M-30 -10 C-20 -40 20 -40 30 -10" stroke="#fff" stroke-width="1.5" fill="none" opacity=".3"/><g stroke="#ddd" stroke-width="3" fill="none"><path d="M-30 4 Q0 14 30 4"/><path d="M-28 16 Q0 26 28 16"/><path d="M-12 4 L-12 24 M12 4 L12 24"/></g><circle cx="-38" cy="0" r="5" fill="#ddd"/><circle cx="38" cy="0" r="5" fill="#ddd"/>`;
      case "pilgrim": return `<path d="M-48 -30 Q0 -40 48 -30 Q0 -20 -48 -30 Z" fill="#1d1d22"/><path d="M-28 -34 L-22 -82 L22 -82 L28 -34 Z" fill="#26262c"/><rect x="-27" y="-46" width="54" height="9" fill="#5a4a3a"/><rect x="-8" y="-48" width="16" height="13" fill="none" stroke="#d9b25a" stroke-width="3"/>`;
      case "astro": return `<circle cx="0" cy="-6" r="62" fill="#bfe6ff" fill-opacity=".14" stroke="#f4f1ea" stroke-width="3"/><path d="M-40 -46 A54 54 0 0 1 -6 -62" stroke="#fff" stroke-width="5" opacity=".6" fill="none" stroke-linecap="round"/><path d="M-50 40 Q0 66 50 40" stroke="#c6ccd6" stroke-width="8" fill="none"/>`;
    }
    return "";
  }

  /* ----- Kleidung ----- */
  function topSVG(it, id, sk) {
    const top = it.color, topd = dk(top, .28), F = `fill="url(#${id}t)"`;
    let s = `<path d="M86 120 L86 150 Q100 158 114 150 L114 120 Z" fill="${dk(sk, .12)}"/><path d="M86 132 Q100 144 114 132 L114 140 Q100 150 86 140 Z" fill="${dk(sk, .25)}" opacity=".4"/>`;
    const sh = "M18 200 C20 174 44 160 76 154 Q100 166 124 154 C156 160 180 174 182 200 Z";
    const hood = c => `<path d="M66 156 C70 140 84 148 100 164 C116 148 130 140 134 156 C126 176 74 176 66 156 Z" fill="${c}"/><path d="M92 166 L90 192 M108 166 L110 192" stroke="#f4f1ea" stroke-width="2.2" stroke-linecap="round"/><circle cx="90" cy="193" r="2" fill="#f4f1ea"/><circle cx="110" cy="193" r="2" fill="#f4f1ea"/>`;
    switch (it.kind) {
      case "hoodie": s += `<path d="${sh}" ${F}/>${hood(topd)}` + (it.text ? `<text x="148" y="191" font-family="Arial Black,Arial" font-weight="900" font-size="${it.text.length > 6 ? 10 : 11}" fill="#f2c230" text-anchor="middle" transform="rotate(-8 148 191)">${it.text}</text>` : ""); break;
      case "football": s += `<path d="${sh}" ${F}/><path d="M78 154 L100 178 L122 154" stroke="#fff" stroke-width="5" fill="none"/><path d="M30 186 L50 172 M170 186 L150 172" stroke="#fff" stroke-width="4"/><text x="146" y="196" font-family="Arial Black,Arial" font-weight="900" font-size="18" fill="#fff" text-anchor="middle">8</text>`; break;
      case "judogi": s += `<path d="${sh}" fill="#fbfbf8"/><path d="M76 154 L100 186 L124 154" stroke="#d8d8d0" stroke-width="5" fill="none"/><path d="M80 154 L100 182" stroke="#e8e8e0" stroke-width="8"/><rect x="30" y="186" width="140" height="7" fill="#1d1d22"/><path d="M96 193 L90 200 M104 193 L110 200" stroke="#1d1d22" stroke-width="5"/>`; break;
      case "delantal": s += `<path d="${sh}" ${F}/><path d="M78 156 L122 156 L132 200 L68 200 Z" fill="#fbfbf8" stroke="#d8d8d0"/><path d="M78 156 Q72 150 76 146 M122 156 Q128 150 124 146" stroke="#d8d8d0" stroke-width="2" fill="none"/><rect x="90" y="176" width="20" height="12" rx="2" fill="none" stroke="#ff8a2a" stroke-width="2"/><text x="100" y="172" font-size="9" text-anchor="middle">🍳</text>`; break;
      case "uvas": s += `<path d="${sh}" ${F}/><path d="M76 154 Q100 170 124 154" stroke="#e8e0c8" stroke-width="6" fill="none"/><g fill="#9b4fc4">${[[60,176],[70,170],[80,176],[68,182],[78,186],[88,182],[112,182],[122,186],[132,182],[120,176],[130,170],[140,176]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.6"/>`).join("")}</g><path d="M70 166 l4 -6 M130 166 l-4 -6" stroke="#2a7a2a" stroke-width="2"/><circle cx="100" cy="184" r="9" fill="#fff8e0" stroke="#c9a24a" stroke-width="2"/><path d="M100 184 L100 177 M100 184 L105 184" stroke="#333" stroke-width="1.6"/><path d="M22 196 L178 196" stroke="#e8e0c8" stroke-width="4" stroke-dasharray="6 5"/>`; break;
      case "club": {
        const c2 = it.c2 || "#fff", tr = it.trim || "#fff", nc = it.numc || "#fff", cl = `${id}cl`;
        let pat = "";
        if (it.pat === "halves") pat = `<rect x="100" y="140" width="90" height="60" fill="${c2}"/>`;
        if (it.pat === "pin") pat = [40, 56, 72, 88, 104, 120, 136, 152].map(x => `<rect x="${x}" y="140" width="3" height="60" fill="${c2}" opacity=".85"/>`).join("");
        if (it.pat === "band") pat = (it.band || [c2]).map((c, i) => `<rect x="0" y="${170 + i * 4}" width="200" height="4" fill="${c}"/>`).join("");
        if (it.pat === "side") pat = `<path d="M22 200 C26 180 40 168 56 162 L62 168 C48 174 36 186 32 200 Z" fill="${c2}"/><path d="M178 200 C174 180 160 168 144 162 L138 168 C152 174 164 186 168 200 Z" fill="${c2}"/><path d="M32 200 C36 186 48 174 62 168 L66 172 C54 178 44 188 40 200 Z M168 200 C164 186 152 174 138 168 L134 172 C146 178 156 188 160 200 Z" fill="${it.c3 || tr}"/>`;
        const num = it.num === undefined || it.num === null || it.num === "" ? 10 : it.num;
        s += `<clipPath id="${cl}"><path d="${sh}"/></clipPath><path d="${sh}" ${F}/><g clip-path="url(#${cl})">${pat}<path d="M18 200 L18 140 L60 140 Q30 170 26 200 Z M182 200 L182 140 L140 140 Q170 170 174 200 Z" fill="#000" opacity=".08"/></g>` +
          (it.shoulder ? `<path d="M34 176 C46 166 62 160 78 156 M166 176 C154 166 138 160 122 156" stroke="${it.shoulder}" stroke-width="3" fill="none" stroke-linecap="round"/>` : "") +
          `<path d="M80 154 L100 172 L120 154" stroke="${tr}" stroke-width="5" fill="none" stroke-linejoin="round"/>` +
          (it.stars ? Array.from({ length: it.stars }, (_, i) => `<polygon points="${starPts(134 + (i - (it.stars - 1) / 2) * 8.5, 172, 3.8)}" fill="${it.starc || "#f2c230"}" stroke="${dk(it.starc || "#f2c230", .35)}" stroke-width=".4"/>`).join("") : "") +
          (it.collar ? `<path d="M85 157 L100 170 L115 157" stroke="${it.collar}" stroke-width="2" fill="none"/>` : "") +
          `<text x="144" y="${it.stars ? 197 : 195}" font-family="Arial Black,Arial" font-weight="900" font-size="${it.stars ? 15 : String(num).length > 1 ? 16 : 18}" fill="${nc}" stroke="${it.nums || "none"}" stroke-width="${it.nums ? 1.2 : 0}" paint-order="stroke" text-anchor="middle">${num}</text>`;
        break; }
      case "espana": s += `<path d="${sh}" ${F}/><path d="M78 154 L100 174 L122 154" stroke="#f1bf00" stroke-width="5" fill="none"/><path d="M24 186 C40 176 60 170 70 168 M176 186 C160 176 140 170 130 168" stroke="#f1bf00" stroke-width="4" fill="none"/><text x="100" y="194" font-family="Arial Black,Arial" font-weight="900" font-size="14" fill="#f1bf00" text-anchor="middle" letter-spacing="1">ESPAÑA</text>`; break;
      case "poncho": s += `<path d="${sh}" fill="#5a4a3a"/><path d="M10 200 L66 150 Q100 170 134 150 L190 200 Z" fill="${top}"/><path d="M26 186 L174 186" stroke="#f1bf00" stroke-width="5"/><path d="M38 176 L162 176" stroke="#2ab0a0" stroke-width="4"/><path d="M48 167 L152 167" stroke="#e63946" stroke-width="3"/><path d="M20 194 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6" stroke="#fff" stroke-width="2" fill="none"/><path d="M84 158 Q100 168 116 158" stroke="${topd}" stroke-width="3" fill="none"/>`; break;
      case "moda": s += `<path d="${sh}" ${F}/><path d="M76 154 Q100 170 124 154 L120 162 Q100 176 80 162 Z" fill="#1d1d22"/><path d="M100 168 L100 200" stroke="#cfcfd4" stroke-width="2.4"/><path d="M28 186 L40 166 M34 190 L46 168 M172 186 L160 166 M166 190 L154 168" stroke="#1d1d22" stroke-width="3"/><rect x="62" y="180" width="18" height="3" rx="1.5" fill="#1d1d22"/><rect x="120" y="180" width="18" height="3" rx="1.5" fill="#1d1d22"/><path d="M18 200 L182 200 L181 194 L19 194 Z" fill="#1d1d22"/>`; break;
      case "jacket": s += `<path d="${sh}" ${F}/><path d="M76 154 L92 186 L100 166 L108 186 L124 154 Q100 168 76 154 Z" fill="#f2f2f0"/><path d="M76 154 L90 190 L84 200 L64 200 Z M124 154 L110 190 L116 200 L136 200 Z" fill="${lt(top, .12)}"/><path d="M60 178 h18 v10 h-18 Z M122 178 h18 v10 h-18 Z" fill="none" stroke="${topd}" stroke-width="1.5"/><path d="M56 168 L54 200 M144 168 L146 200" stroke="#e8c070" stroke-width="1" stroke-dasharray="3 2"/><circle cx="69" cy="183" r="1.6" fill="#d9b25a"/><circle cx="131" cy="183" r="1.6" fill="#d9b25a"/>`; break;
      case "dress": s += `<path d="${sh}" fill="${dk(sk, .03)}"/><path d="M58 200 C60 182 66 170 74 164 L78 156 Q100 182 122 156 L126 164 C134 170 140 182 142 200 Z" ${F}/><path d="M74 158 L64 156 M126 158 L136 156" stroke="${topd}" stroke-width="4" stroke-linecap="round"/><path d="M80 176 Q100 188 120 176" stroke="${lt(top, .3)}" stroke-width="1.5" fill="none"/>`; break;
      case "sweater": s += `<path d="${sh}" ${F}/><path d="M78 154 Q100 170 122 154 L122 161 Q100 177 78 161 Z" fill="${topd}"/>` + [0, 1, 2, 3, 4, 5].map(i => `<path d="M${81 + i * 7.5} ${158 + [1, 3, 4, 4, 3, 1][i]} l0 5" stroke="${dk(top, .4)}" stroke-width="1"/>`).join("") + `<path d="M40 186 Q100 176 160 186 M46 194 Q100 184 154 194" stroke="${topd}" stroke-width="1" opacity=".5" fill="none"/>`; break;
      case "detective": s += `<path d="${sh}" ${F}/><path d="M70 150 L92 194 L100 170 L108 194 L130 150 L120 148 L100 166 L80 148 Z" fill="${lt(top, .12)}" stroke="${topd}" stroke-width="1"/><path d="M100 170 L100 200" stroke="${topd}" stroke-width="1.5"/><circle cx="90" cy="196" r="2.2" fill="#5a4026"/><circle cx="110" cy="196" r="2.2" fill="#5a4026"/><path d="M84 160 Q100 172 116 160" fill="#f2f2f0"/>`; break;
      case "space": s += `<path d="${sh}" ${F}/><path d="M68 158 Q100 182 132 158 L132 166 Q100 192 68 166 Z" fill="#c6ccd6"/><rect x="120" y="176" width="22" height="16" rx="3" fill="#3a6fd8"/><circle cx="126" cy="184" r="2.2" fill="#ff5a5a"/><circle cx="131" cy="184" r="2.2" fill="#ffd34d"/><circle cx="136" cy="184" r="2.2" fill="#4cff9a"/><circle cx="64" cy="184" r="8" fill="#3a6fd8"/><polygon points="${starPts(64, 184, 5)}" fill="#fff"/>`; break;
      case "xmas": s += `<path d="${sh}" ${F}/><path d="M78 154 Q100 170 122 154 L122 161 Q100 177 78 161 Z" fill="#f4f1ea"/><path d="M24 186 L36 178 L48 186 L60 178 L72 186 L84 178 L96 186 L108 178 L120 186 L132 178 L144 186 L156 178 L168 186 L178 180" stroke="#f4f1ea" stroke-width="3" fill="none"/><path d="M40 194 l4 -4 l4 4 l-4 4 Z M96 196 l4 -4 l4 4 l-4 4 Z M152 194 l4 -4 l4 4 l-4 4 Z" fill="#2f8a4a"/>`; break;
      case "hero": s += `<path d="M14 200 C18 176 40 158 70 152 L130 152 C160 158 182 176 186 200 Z" fill="#d23b3b"/><path d="${sh}" ${F}/><path d="M78 154 Q100 168 122 154" stroke="${topd}" stroke-width="3" fill="none"/><path d="M84 172 L116 172 L100 196 Z" fill="#ffd23a" stroke="#d23b3b" stroke-width="2"/><polygon points="${starPts(100, 180, 6)}" fill="#d23b3b"/>`; break;
      case "galaxyhoodie": s += `<defs><linearGradient id="${id}gh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1b1f5e"/><stop offset=".5" stop-color="#4a2a90"/><stop offset="1" stop-color="#b0408e"/></linearGradient></defs><path d="${sh}" fill="url(#${id}gh)"/>` + [[40, 186, 3, 0], [64, 176, 2.5, .6], [140, 178, 3, 1.1], [160, 190, 2.5, .3], [120, 194, 2, 1.6], [54, 196, 2, .9]].map(p => tw(p[0], p[1], p[2], "#fff", p[3], 1.8)).join("") + hood("#2a1d5c"); break;
      case "armor": s += `<defs><linearGradient id="${id}ar" x1="0" x2="1"><stop offset="0" stop-color="#e8edf3"/><stop offset=".5" stop-color="#b9c1cc"/><stop offset="1" stop-color="#7d8794"/></linearGradient></defs><path d="${sh}" fill="url(#${id}ar)" stroke="#6a7686" stroke-width="1.5"/><path d="M76 154 Q100 166 124 154 L124 164 Q100 176 76 164 Z" fill="#9aa6b5" stroke="#6a7686" stroke-width="1"/><path d="M20 196 C24 178 40 168 60 164 M180 196 C176 178 160 168 140 164" stroke="#6a7686" stroke-width="2" fill="none"/><path d="M100 170 L100 200" stroke="#6a7686" stroke-width="1.5"/>${[[64, 170], [136, 170], [46, 180], [154, 180]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2" fill="#5a6472"/>`).join("")}<path d="M88 182 L112 182 L100 198 Z" fill="#d23b3b"/>`; break;
      case "led": s += `<path d="${sh}" ${F}/><path d="M76 154 L92 186 L100 166 L108 186 L124 154 Q100 168 76 154 Z" fill="#2a2d36"/>` + [["M24 190 Q60 170 92 186", 0], ["M176 190 Q140 170 108 186", .5], ["M40 200 Q70 184 96 196", 1], ["M160 200 Q130 184 104 196", 1.5]].map(l => `<path d="${l[0]}" stroke="#ff2a8a" stroke-width="3" fill="none" stroke-linecap="round">${anim("stroke", "#ff2a8a;#3ff0ff;#7cff6b;#ffd23a;#ff2a8a", 2, l[1])}</path>`).join(""); break;
      case "stormchaser": s += `<path d="${sh}" ${F}/><path d="M66 156 C70 140 84 148 100 164 C116 148 130 140 134 156 C126 176 74 176 66 156 Z" fill="${topd}"/><path d="M100 164 L100 200" stroke="#555" stroke-width="2.5"/><path d="M24 184 L80 178 M120 178 L176 184 M30 194 L80 188 M120 188 L170 194" stroke="#d8e0e8" stroke-width="4"/><text x="146" y="174" font-family="Arial Black,Arial" font-size="7" fill="#222" text-anchor="middle">STORM</text><text x="146" y="181" font-family="Arial Black,Arial" font-size="7" fill="#222" text-anchor="middle">CHASER</text>`; break;
      case "tech": s += `<path d="${sh}" ${F}/>${hood(topd)}` + ["M30 196 L30 184 L48 184 L48 172","M60 200 L60 188 L74 188","M170 196 L170 184 L152 184 L152 172","M140 200 L140 190 L126 190"].map((d,i)=>`<path d="${d}" stroke="#3ff0ff" stroke-width="1.8" fill="none">${anim("stroke","#3ff0ff;#7cff6b;#3ff0ff",2,i*.4)}</path>`).join("") + [[48,172],[74,188],[152,172],[126,190]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2.5" fill="#3ff0ff"/>`).join(""); break;
      case "racing": s += `<path d="${sh}" ${F}/><path d="M78 154 Q100 166 122 154 L122 162 Q100 174 78 162 Z" fill="#1d1d22"/><path d="M40 170 L70 200 M160 170 L130 200" stroke="#fff" stroke-width="6"/><path d="M40 170 L70 200 M160 170 L130 200" stroke="#1d1d22" stroke-width="2"/><rect x="54" y="176" width="22" height="10" rx="2" fill="#ffd23a"/><text x="65" y="184" font-family="Arial Black" font-size="7" fill="#222" text-anchor="middle">RACE</text><rect x="124" y="176" width="22" height="10" rx="2" fill="#fff"/><text x="135" y="184" font-family="Arial Black" font-size="7" fill="#d23b3b" text-anchor="middle">24</text>`; break;
      case "abishirt": s += `<path d="${sh}" ${F}/><path d="M80 154 Q100 170 120 154" stroke="${topd}" stroke-width="3" fill="none"/><text x="100" y="186" font-family="Arial Black,Arial" font-weight="900" font-size="${(it.l1 || "ABI").length > 5 ? 9 : 15}" fill="${it.text2 || "#f2c230"}" text-anchor="middle">${it.l1 || "ABI"}</text><text x="100" y="198" font-family="Arial Black,Arial" font-weight="900" font-size="11" fill="${it.text2 || "#f2c230"}" text-anchor="middle" letter-spacing="1">${it.l2 || "2029"}</text>`; break;
      case "abihoodie": s += `<path d="${sh}" ${F}/>${hood(topd)}<text x="58" y="190" font-family="Arial Black,Arial" font-weight="900" font-size="${(it.l1 || "ABI").length > 5 ? 7 : 12}" fill="#f2c230" text-anchor="middle" transform="rotate(8 58 190)">${it.l1 || "ABI"}</text><text x="146" y="190" font-family="Arial Black,Arial" font-weight="900" font-size="12" fill="#f2c230" text-anchor="middle" transform="rotate(-8 146 190)">${it.l2 || "2029"}</text>`; break;
      case "toga": s += `<path d="${sh}" ${F}/><path d="M78 154 L92 200 L108 200 L122 154 Q100 166 78 154 Z" fill="#f4f1ea"/><path d="M74 154 L88 200 L76 200 L64 158 Z M126 154 L112 200 L124 200 L136 158 Z" fill="#f2c230"/><text x="76" y="190" font-family="Arial Black,Arial" font-size="6" fill="#1d1d22" text-anchor="middle" transform="rotate(-74 76 190)">${it.l3 || "ABI 2029"}</text><text x="124" y="190" font-family="Arial Black,Arial" font-size="6" fill="#1d1d22" text-anchor="middle" transform="rotate(74 124 190)">${it.l4 || "KWG"}</text>`; break;
      case "gala": s += `<path d="${sh}" ${F}/><path d="M80 154 L100 192 L120 154 Q100 164 80 154 Z" fill="#fbfbf8"/><path d="M78 154 L96 196 L84 200 L66 200 L70 160 Z M122 154 L104 196 L116 200 L134 200 L130 160 Z" fill="${lt(top, .1)}"/><path d="M92 162 L100 166 L108 162 L108 170 L100 166 L92 170 Z" fill="${it.text2 || "#c8324a"}"/><circle cx="100" cy="180" r="1.6" fill="#333"/><circle cx="100" cy="190" r="1.6" fill="#333"/><path d="M130 176 l6 -2 l1 4 z" fill="${it.text2 || "#c8324a"}"/>`; break;
      default: s += `<path d="${sh}" ${F}/><path d="M80 154 Q100 170 120 154" stroke="${topd}" stroke-width="3" fill="none"/><path d="M80 154 Q100 166 120 154" stroke="${lt(top, .25)}" stroke-width="1" fill="none"/>`;
    }
    return s;
  }

  /* ----- Extras (Haustiere & Gadgets) ----- */
  function extraSVG(it) {
    switch (it.kind) {
      case "taxi": return `<g transform="translate(130 164)"><path d="M2 22 L8 10 Q10 6 16 6 L44 6 Q50 6 54 12 L64 14 Q70 15 70 22 L70 28 L0 28 Z" fill="#f6c21a" stroke="#222" stroke-width="1.5"/><path d="M14 10 L20 8 L40 8 L46 13 L14 13 Z" fill="#bfe6ff"/><rect x="26" y="0" width="16" height="6" rx="1" fill="#fff" stroke="#222"/><text x="34" y="5" font-family="Arial Black" font-size="4.5" text-anchor="middle">TAXI</text><path d="M4 20 L68 20" stroke="#222" stroke-width="2" stroke-dasharray="4 3"/><circle cx="16" cy="29" r="6" fill="#222"/><circle cx="56" cy="29" r="6" fill="#222"/></g>`;
      case "pompoms": return [[26,176,0],[174,176,.3]].map(p=>`<g><g transform="translate(${p[0]} ${p[1]})">${Array.from({length:14},(_,i)=>{const a=i*25.7*Math.PI/180;return `<line x1="0" y1="0" x2="${(Math.cos(a)*20).toFixed(1)}" y2="${(Math.sin(a)*20).toFixed(1)}" stroke="${i%2?"#d23b3b":"#f4f1ea"}" stroke-width="4" stroke-linecap="round"/>`}).join("")}</g><animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" dur=".6s" begin="${p[2]}s" repeatCount="indefinite"/></g>`).join("");
      case "turkey": return `<g transform="translate(150 150)">${[-50,-25,0,25,50].map((a,i)=>`<ellipse cx="18" cy="14" rx="7" ry="20" fill="${["#b8342a","#e0a020","#8a5a2a","#e0a020","#b8342a"][i]}" transform="rotate(${a} 18 34)"/>`).join("")}<ellipse cx="18" cy="38" rx="16" ry="14" fill="#7a4a22"/><circle cx="18" cy="22" r="8" fill="#8a5a32"/><circle cx="16" cy="20" r="1.8" fill="#111"/><path d="M22 22 L28 24 L22 26 Z" fill="#f2c230"/><path d="M20 26 Q22 34 18 34" stroke="#d23b3b" stroke-width="3" fill="none"/></g>`;
      case "surfboard": return `<g transform="rotate(18 170 150)"><ellipse cx="170" cy="150" rx="14" ry="56" fill="#3ab0ff" stroke="#1a6aa0" stroke-width="2"/><path d="M170 96 L170 204" stroke="#ffd23a" stroke-width="4"/><path d="M162 120 L178 120" stroke="#ff4f8b" stroke-width="3"/></g>`;
      case "trumpet": return `<g transform="translate(128 150) rotate(-20)"><rect x="0" y="10" width="44" height="5" rx="2" fill="#e0b03a"/><path d="M44 4 L66 -6 L66 30 L44 20 Z" fill="#f2c230" stroke="#b8860b" stroke-width="1.5"/><rect x="14" y="2" width="4" height="10" fill="#b8860b"/><rect x="22" y="2" width="4" height="10" fill="#b8860b"/><rect x="30" y="2" width="4" height="10" fill="#b8860b"/><path d="M8 18 Q26 30 42 18" stroke="#e0b03a" stroke-width="4" fill="none"/></g><text x="186" y="128" font-size="14" fill="#2a2a2a" opacity="0">♪${anim("opacity","0;1;0",1.6)}<animateTransform attributeName="transform" type="translate" values="0 0;-6 -20" dur="1.6s" repeatCount="indefinite"/></text>`;
      case "alligator": return `<g transform="translate(112 168)"><path d="M0 18 Q20 4 50 8 L86 12 Q88 22 80 26 L50 28 Q20 32 0 18 Z" fill="#4a8a3a" stroke="#2a5a22" stroke-width="1.5"/>${[20,32,44,56].map(x=>`<path d="M${x} 8 l4 -5 l4 5" fill="#3a7a2a"/>`).join("")}<g><path d="M50 10 L88 8 L88 14 L54 16 Z" fill="#5a9a4a" stroke="#2a5a22" stroke-width="1"/>${[60,68,76,84].map(x=>`<path d="M${x} 14 l2 3 l2 -3" fill="#fff"/>`).join("")}<animateTransform attributeName="transform" type="rotate" values="0 52 14;-8 52 14;0 52 14" dur="2.4s" repeatCount="indefinite"/></g><circle cx="58" cy="9" r="3" fill="#ffd23a"/><circle cx="58" cy="9" r="1.3" fill="#111"/></g>`;
      case "bufanda": return `<g><path d="M68 150 Q100 170 132 150 L134 162 Q100 182 66 162 Z" fill="#1d4a8a"/><rect x="104" y="160" width="16" height="38" rx="4" fill="#1d4a8a" transform="rotate(-6 112 160)"/><g fill="#ffd23a">${[[80,160],[100,166],[120,160],[111,178],[113,190]].map(([x,y])=>`<path d="M${x} ${y-4} l1.2 2.6 2.8 .3 -2.1 1.9 .6 2.8 -2.5 -1.4 -2.5 1.4 .6 -2.8 -2.1 -1.9 2.8 -.3Z"/>`).join("")}</g><path d="M104 196 l0 4 M108 196 l0 4 M112 196 l0 4 M116 196 l0 4" stroke="#1d4a8a" stroke-width="2"/></g>`;
      case "mochila": return `<g><rect x="146" y="148" width="36" height="48" rx="11" fill="#3a78d8" stroke="#24508f" stroke-width="2"/><rect x="152" y="170" width="24" height="16" rx="5" fill="#24508f"/><path d="M156 160 L172 160" stroke="#ffd23a" stroke-width="2.5"/><path d="M70 156 Q66 176 68 200 M130 156 Q134 176 132 200" stroke="#24508f" stroke-width="7" fill="none"/><rect x="63" y="176" width="10" height="6" rx="1" fill="#ffd23a"/><rect x="127" y="176" width="10" height="6" rx="1" fill="#ffd23a"/></g>`;
      case "headphones": return `<g transform="translate(100 96) scale(1.15)"><path d="M-40 -4 C-44 -72 44 -72 40 -4" stroke="#24242c" stroke-width="5" fill="none"/><rect x="-47" y="-13" width="13" height="24" rx="5" fill="#ef5b3a"/><rect x="34" y="-13" width="13" height="24" rx="5" fill="#ef5b3a"/></g>`;
      case "cat": return `<g transform="translate(150 150) scale(.9)"><path d="M30 40 Q48 24 38 8" stroke="#e08a2e" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="16" cy="42" rx="22" ry="14" fill="#f39a3b"/><circle cx="6" cy="20" r="14" fill="#f39a3b"/><path d="M-6 12 L-4 -2 L4 8 Z M18 12 L16 -2 L8 8 Z" fill="#f39a3b"/><path d="M-3 10 L-3 2 L2 8 Z M15 10 L15 2 L10 8 Z" fill="#ffb3a0"/><path d="M0 26 q6 4 12 0" stroke="#c46f1e" stroke-width="1" fill="none"/><circle cx="1" cy="19" r="2.2" fill="#2a2a2a"/><circle cx="11" cy="19" r="2.2" fill="#2a2a2a"/><path d="M5 23 l1 1 l1 -1" stroke="#7a3a20" stroke-width="1.2" fill="none"/></g>`;
      case "dog": return `<g transform="translate(144 146) scale(.95)"><ellipse cx="22" cy="46" rx="24" ry="14" fill="#a8743f"/><ellipse cx="12" cy="24" rx="15" ry="14" fill="#c08850"/><ellipse cx="-1" cy="22" rx="6" ry="12" fill="#7a5028" transform="rotate(20 -1 22)"/><ellipse cx="25" cy="22" rx="6" ry="12" fill="#7a5028" transform="rotate(-20 25 22)"/><ellipse cx="12" cy="31" rx="8" ry="6" fill="#e8c9a0"/><circle cx="12" cy="28" r="2.6" fill="#2a2a2a"/><circle cx="7" cy="21" r="2" fill="#2a2a2a"/><circle cx="17" cy="21" r="2" fill="#2a2a2a"/><path d="M2 36 Q12 40 22 36" stroke="#d23b3b" stroke-width="3" fill="none"/></g>`;
      case "hamster": return `<g transform="translate(150 162)"><ellipse cx="18" cy="24" rx="20" ry="15" fill="#e8b878"/><ellipse cx="18" cy="28" rx="12" ry="9" fill="#f8e6c8"/><circle cx="6" cy="10" r="5" fill="#e8b878"/><circle cx="30" cy="10" r="5" fill="#e8b878"/><circle cx="6" cy="10" r="2.5" fill="#ffb3c7"/><circle cx="30" cy="10" r="2.5" fill="#ffb3c7"/><circle cx="12" cy="20" r="2" fill="#2a2a2a"/><circle cx="24" cy="20" r="2" fill="#2a2a2a"/><circle cx="18" cy="25" r="1.6" fill="#d87a8a"/><path d="M8 26 L-2 24 M8 28 L-2 30 M28 26 L38 24 M28 28 L38 30" stroke="#a88050" stroke-width=".8"/></g>`;
      case "parrot": return `<g transform="translate(144 118)"><g><path d="M22 40 L28 70 L20 66 L18 72 L12 44 Z" fill="#2f8ad0"/><ellipse cx="18" cy="30" rx="12" ry="18" fill="#3fae5a"/><circle cx="18" cy="10" r="10" fill="#d23b3b"/><path d="M8 10 Q0 14 6 20 Q10 16 10 12 Z" fill="#f2c230"/><circle cx="16" cy="8" r="3" fill="#fff"/><circle cx="15.5" cy="8" r="1.6" fill="#111"/><path d="M14 28 Q22 40 30 30" stroke="#2f8a4a" stroke-width="2" fill="none"/><animateTransform attributeName="transform" type="rotate" values="0 18 60;-5 18 60;0 18 60" dur="2s" repeatCount="indefinite"/></g></g>`;
      case "owl": return `<g transform="translate(146 138)"><ellipse cx="22" cy="34" rx="20" ry="24" fill="#8a6a48"/><ellipse cx="22" cy="40" rx="12" ry="14" fill="#d8c0a0"/><path d="M6 14 L4 2 L14 10 Z M38 14 L40 2 L30 10 Z" fill="#8a6a48"/><circle cx="14" cy="22" r="7.5" fill="#fff"/><circle cx="30" cy="22" r="7.5" fill="#fff"/><circle cx="14" cy="22" r="4" fill="#e8a020"/><circle cx="30" cy="22" r="4" fill="#e8a020"/><circle cx="14" cy="22" r="2" fill="#111"/><circle cx="30" cy="22" r="2" fill="#111"/><path d="M22 26 L19 30 L25 30 Z" fill="#e8a020"/><ellipse cx="14" cy="22" rx="8" ry="0" fill="#8a6a48"><animate attributeName="ry" values="0;0;8;0" keyTimes="0;.9;.95;1" dur="4s" repeatCount="indefinite"/></ellipse><ellipse cx="30" cy="22" rx="8" ry="0" fill="#8a6a48"><animate attributeName="ry" values="0;0;8;0" keyTimes="0;.9;.95;1" dur="4s" repeatCount="indefinite"/></ellipse></g>`;
      case "drone": return `<g><g transform="translate(160 40)"><rect x="-14" y="-6" width="28" height="12" rx="6" fill="#d8dde4" stroke="#7d8794" stroke-width="1"/><circle cx="0" cy="0" r="4" fill="#2a2f38"/><circle cx="0" cy="0" r="2" fill="#3ff0ff">${anim("fill", "#3ff0ff;#ff2a8a;#3ff0ff", 1.5)}</circle><path d="M-14 -4 L-22 -10 M14 -4 L22 -10" stroke="#7d8794" stroke-width="2"/><ellipse cx="-22" cy="-11" rx="9" ry="2" fill="#9aa6b5">${anim("rx", "9;2;9", .2)}</ellipse><ellipse cx="22" cy="-11" rx="9" ry="2" fill="#9aa6b5">${anim("rx", "2;9;2", .2)}</ellipse><path d="M-4 6 L-6 12 M4 6 L6 12" stroke="#7d8794" stroke-width="1.5"/></g><animateTransform attributeName="transform" type="translate" values="0 0;-6 6;0 0;4 4;0 0" dur="4s" repeatCount="indefinite"/></g>`;
      case "dragon": return `<g><g transform="translate(140 118)"><path d="M10 40 Q-6 50 -2 66 Q6 56 14 54" fill="#3fae5a"/><g><path d="M14 20 L-10 0 L0 18 L-14 14 L6 30 Z" fill="#2f8a4a"/><animateTransform attributeName="transform" type="rotate" values="0 14 24;-25 14 24;0 14 24" dur=".6s" repeatCount="indefinite"/></g><ellipse cx="22" cy="38" rx="14" ry="16" fill="#4fd17a"/><ellipse cx="22" cy="42" rx="8" ry="10" fill="#c8f0a0"/><g><path d="M30 20 L54 2 L44 20 L58 16 L36 30 Z" fill="#2f8a4a"/><animateTransform attributeName="transform" type="rotate" values="0 30 24;25 30 24;0 30 24" dur=".6s" repeatCount="indefinite"/></g><circle cx="22" cy="16" r="11" fill="#4fd17a"/><path d="M14 8 L12 -2 L18 6 Z M30 8 L32 -2 L26 6 Z" fill="#f2c230"/><circle cx="18" cy="14" r="2.2" fill="#111"/><circle cx="27" cy="14" r="2.2" fill="#111"/><circle cx="18.6" cy="13.4" r=".7" fill="#fff"/><circle cx="27.6" cy="13.4" r=".7" fill="#fff"/><path d="M18 21 Q22 24 26 21" stroke="#1d5a30" stroke-width="1.2" fill="none"/><path d="M33 22 Q40 20 44 24" stroke="#ff9a1a" stroke-width="3" fill="none" stroke-linecap="round" opacity="0">${anim("opacity", "0;0;1;0", 3)}</path></g><animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="1.2s" repeatCount="indefinite"/></g>`;
    }
    return "";
  }

  function chestJewel(it) {
    if (it.kind === "nugget") return `<path d="M84 150 Q100 172 116 150" stroke="#e0b03a" stroke-width="1.6" fill="none"/><path d="M95 166 L100 160 L106 163 L107 170 L101 175 L94 172 Z" fill="#f2c230" stroke="#b8860b" stroke-width="1"/>${tw(104,164,3,"#fff",0,1.8)}`;
    if (it.kind === "equality") return `<circle cx="64" cy="180" r="10" fill="#f4f1ea" stroke="#2a2a2a" stroke-width="1.5"/><circle cx="64" cy="180" r="7.5" fill="#3a6fd8"/><rect x="59" y="176" width="10" height="2.4" fill="#fff"/><rect x="59" y="181.5" width="10" height="2.4" fill="#fff"/>`;
    return "";
  }

  function clean(eq) {
    const e = Object.assign({}, DEFAULT);
    if (eq) for (const k of SLOTS) if (eq[k] && byId[eq[k]] && byId[eq[k]].slot === k) e[k] = eq[k];
    if (eq && eq.num !== undefined && eq.num !== null && eq.num !== "" && +eq.num >= 0 && +eq.num <= 99) e.num = Math.floor(+eq.num);
    return e;
  }
  function avatarSVG(eq) {
    const e = clean(eq), id = "av" + (RID++);
    const it = k => byId[e[k]];
    const sk = it("skin").color, hcIt = it("haircolor"), hc = hcIt.color, top = it("top").color;
    const defs = `<linearGradient id="${id}sk" x1="0" x2="1"><stop offset="0" stop-color="${lt(sk, .08)}"/><stop offset=".65" stop-color="${sk}"/><stop offset="1" stop-color="${dk(sk, .14)}"/></linearGradient>
      <linearGradient id="${id}t" x1="0" x2="1"><stop offset="0" stop-color="${lt(top, .12)}"/><stop offset=".6" stop-color="${top}"/><stop offset="1" stop-color="${dk(top, .25)}"/></linearGradient>
      <radialGradient id="${id}bl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e86a7a" stop-opacity=".28"/><stop offset="1" stop-color="#e86a7a" stop-opacity="0"/></radialGradient>` + hairDefs(hcIt, id);
    const fancy = !!hcIt.fx;
    const hd = fancy ? dk(hc, .45) : dk(hc, .4), hl = fancy ? "#ffffff" : lt(hc, .35);
    const style = it("hairstyle").kind;
    const hair = style === "scarf" ? scarfShapes(it("hairstyle").color) : hairShapes(style, `fill="url(#${id}h)"`, hd, hl);
    let glowBack = "", glowFront = "";
    if (hcIt.fx === "neon" && style !== "scarf") {
      const g = hairShapes(style, `fill="#3ff0ff"`, "#3ff0ff", "#3ff0ff");
      const wrap = x => `<g filter="url(#${id}glow)" opacity=".8">${x}${anim("opacity", ".35;.9;.35", 1.8)}</g>`;
      glowBack = wrap(g.back); glowFront = wrap(g.front);
    }
    const browC = fancy ? "#4a2f22" : dk(hc, .25);
    const H = s => `<g transform="translate(100 96) scale(1.15)">${s}</g>`;
    let s = `<defs>${defs}</defs>` + background(it("bg"), id) + auraSVG(it("aura"), id);
    s += H(glowBack + hair.back);
    s += topSVG(Object.assign({}, it("top"), { num: e.num }), id, sk) + chestJewel(it("jewellery"));
    s += H(face(sk, it("eyes"), e.lashes === "lash-on", browC, id) + facePaint(it("face"), sk) + jewellery(it("jewellery")) + glowFront + hair.front + (style === "scarf" ? "" : hairExtras(hcIt, style)) + glassesSVG(it("glasses"), id) + hatSVG(it("hat"), id));
    s += extraSVG(it("extra"));
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto">${s}</svg>`;
  }
  function rarity(price) {
    if (!price) return { name: "Free", color: "#7dffb0" };
    if (price < 100) return { name: "Común", color: "#c9d2e3" };
    if (price < 300) return { name: "Raro", color: "#5aa9ff" };
    if (price < 700) return { name: "Épico", color: "#c07cff" };
    return { name: "Legendario", color: "#f2c230" };
  }
  function inSeason(item) { return !item.months || item.months.indexOf(new Date().getMonth() + 1) >= 0; }
  function levelOf(xp) { let l = 0; LEVEL_XP.forEach(t => { if (xp >= t) l++; }); return l; }
  function levelInfo(xp) {
    const l = levelOf(xp), cur = LEVEL_XP[l - 1] || 0, next = LEVEL_XP[l];
    return { level: l, name: LEVEL_NAMES[l] || "Legend+", xp: xp, cur: cur, next: next, pct: next ? Math.round((xp - cur) / (next - cur) * 100) : 100 };
  }

  function myAvatar() { const s = getSession(); return avatarSVG(s && s.state ? s.state.equipped : null); }
  window.E8 = { trackOpen: trackOpen, CATALOG: CATALOG, SLOTS: SLOTS, TABS: TABS, SLOTNAME: SLOTNAME, DEFAULT: DEFAULT, LEVEL_XP: LEVEL_XP, getSession: getSession, login: login, setPin: setPin, logout: logout, call: call, api: api, errText: errText, reportInto: reportInto, avatarSVG: avatarSVG, myAvatar: myAvatar, clean: clean, rarity: rarity, inSeason: inSeason, levelInfo: levelInfo, item: id => byId[id], ACTIVE_UNITS: ACTIVE_UNITS, available: i => !i.unit || ACTIVE_UNITS.indexOf(i.unit) >= 0, online: () => !!API_URL && API_URL.indexOf("/*") !== 0, flushQueue: flushQueue, confetti: confettiFx, LEVEL_NAMES: LEVEL_NAMES, pending: () => { const s = getSession(); return qGet().filter(x => !s || x.nr === s.nr).length; } };
  if (getSession()) setTimeout(flushQueue, 1500);
})();
