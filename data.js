// Cada proyecto es un objeto. Para anadir uno, copia un bloque y cambia los datos.
// - featured (opcional): el proyecto destacado que se ve en grande en la estanteria.
// - stats (opcional): cifras clave que se ven en la tarjeta destacada.
// - dialogue: lo que digo yo (en primera persona) al pasar el raton por encima o al abrirlo.
// - details (opcional): texto HTML que se ve al abrir el proyecto.
// - about / aboutPoints (opcional): texto de "About the game" y, debajo, una lista de puntos (HTML) con las partes del juego.
// - external (opcional): si existe, la tarjeta abre ese enlace en vez del panel.
// - kind: tipo de proyecto (game | jam | misc): sale en la franja vertical de color de cada banner.
// - logoZoom (opcional): agranda el logo en la vista de todos los proyectos (p. ej. 1.3) si se ve pequeño.
// - dev (opcional): true si el juego esta en desarrollo: debajo de la fecha sale la etiqueta de obra "IN DEV".
// - facts: datos rapidos de la ficha. Mismo orden en todas: Genre, Engine, Team, Platform, Development, My roles, Context
//   y despues los propios de cada proyecto (si falta alguno, se salta; la pagina los ordena igualmente).
const projects = [
    {
        id: 'dorothy', kind: 'game', year: '2025', title: "Dorothy's Job", featured: true,
        banner: 'assets/images/dorothy-banner.jpg', logo: 'assets/images/dorothy-logo.png',
        tags: ['Game', 'Twin-stick Shooter', 'Unreal Engine 5'],
        steam: 'Available now on PC',   // juego publicado en Steam: sale un sello azul en la ficha
        role: 'Mechanics Designer & Producer',
        stats: [['84%', 'positive reviews'], ['40', 'people team']],
        summary: 'Try to beat every level on the clock as Dorothy, the buff maid in this frenetic game mixing cleaning and combat!',
        dialogue: "My pièce de résistance, my most valuable project... (so far). It's out on Steam, and I'm really proud of what we built!",
        youtube: 'LgurwsG-pxo',   // id del trailer en YouTube (lo que va despues de "watch?v=")
        screenshots: ['assets/dorothy/final-1.jpg', 'assets/dorothy/final-2.jpg', 'assets/dorothy/final-3.jpg', 'assets/dorothy/final-4.jpg'],
        links: [
            { text: 'Check on Steam', url: 'https://store.steampowered.com/app/3926730/Dorothys_Job/' }
            // Cuando subas el PDF a assets/dorothy/, descomenta esta linea:
            // , { text: 'Game Design Document', url: 'assets/dorothy/DorothysJob_GDD.pdf' }
        ],
        // --- Ficha completa (se ve al abrir el proyecto, en la propia pagina) ---
        // facts: datos rapidos de la columna lateral
        facts: [
            ['Genre', 'Isometric twin-stick shooter'],
            ['Engine', 'Unreal Engine 5'],
            ['Team', 'Bola 13 Studios (20 to 40 devs)'],
            ['Platform', 'PC (Steam)'],
            ['Development', '10 months'],
            ['My roles', 'Mechanics Designer · Producer · UI Artist'],
            ['Context', 'Game created from scratch'],
            ['Extra', 'Steam launch: 34,600+ units distributed · 550+ wishlists in a 4-week pre-launch campaign<br>Reviews: 84% positive on Steam']
        ],
        about: "Dorothy's Job is a fast-paced isometric twin-stick shooter starring Dorothy, a buff maid tasked with maintaining a Dark Lord's mansion. Master a high-stakes gameplay loop that forces you to balance heavy-duty cleaning with intense combat, all while racing against time. The game uses procedural level generation to keep every run different.<br><br>It is <b>the first game made by Bola 13 Studios</b>, and we took it the whole way: from the selection process where the idea was chosen among several pitches, through pre-production and a 10-month development, to its final launch on Steam.",
        // contributions: lo que hice en cada rol
        contributions: [
            {
                role: 'Mechanics Designer',
                points: [
                    'Designed and iterated the core loop as part of a 6-person design team: a twin-stick shooter where <b>cleaning the mansion matters as much as fighting</b>.',
                    "Set the key design rule: <b>Dorothy cleans, she doesn't destroy</b>. Classic twin-stick tropes like breaking props into debris were discarded, and every mechanic was built around her.",
                    'Kept the GDD as the single source of truth for art and programming, so systems were implemented as designed.'
                ],
                // images: capturas del desarrollo que ilustran este rol (se ven debajo de los puntos)
                images: [
                    { src: "assets/dorothy/dev-dirt-trail.jpg", caption: "Cleaning loop: Dorothy leaves a dirt trail until she reaches a cleaning station." },
                    { src: "assets/dorothy/dev-alpha-room.jpg", caption: "Alpha build: testing the dirtiness meter and the mop charge in a single room." },
                    { src: "assets/dorothy/dev-procedural.jpg", caption: "Procedurally generated rooms during development." }
                ],
                highlights: [
                    ['Procedural generation', 'Balanced the procedurally generated levels together with programming, with backup plans in case the feature failed.'],
                    ['Visual clarity', 'Tuned the two dirt types, bullets, status effects and UI to stay readable in the middle of combat.']
                ],
                // cut: mecanicas descartadas (se ven en un desplegable "Cut mechanics" dentro de este rol)
                cut: [
                    {
                        title: 'Room gimmicks',
                        what: "Each room type had its own special challenge that changed how you played it: a dusty fireplace that kept spawning Dust Bunnies until you cleaned it, a cursed cauldron summoning Oozers until you defeated the marked cultists, or spore bulbs that made Dorothy stink if she stayed too close. General props could also be hit to clean, damage or disorient everything around them.",
                        how: 'Documented every gimmick down to its tunable parameters and the full list of props, animations, VFX and SFX it needed, ready for production.',
                        why: "The concept never got clear enough to fit the core loop organically, it clashed with the procedural generation, and players couldn't tell why some props were interactive and others weren't. With the deadline approaching, we cut it.",
                        kept: 'Some props designed for the gimmicks, like the fireplace and the cauldron, stayed in the final rooms as set dressing.',
                        images: [
                            { src: 'assets/dorothy/cut-fireplace.jpg', caption: 'The fireplace: it was meant to spawn Dust Bunnies until Dorothy cleaned it.' },
                            { src: 'assets/dorothy/cut-cauldron.jpg', caption: 'The cauldron: it was meant to summon Oozers during a ritual.' }
                        ]
                    },
                    {
                        title: 'Weapon modules',
                        what: 'Each weapon could equip modules that changed how it shot or cleaned and modified its effects: different fire rates, burst patterns, area shapes and debuffs, from stacking slows and stuns to floors that stayed clean for a few seconds.',
                        how: 'Defined fire rates, debuff stacking rules, durations and area-of-effect shapes for every module, with tunable values for balancing and audio mock-ups of how each fire rate should feel.',
                        why: "Weapon customization wasn't a core pillar of the game, and with limited time, keeping the four weapons balanced against each other was already a challenge. Multiplying that by modules wasn't worth it.",
                        kept: 'We picked the module we liked most for each weapon and turned it into its final shooting or cleaning mode.',
                        images: [
                            { src: 'assets/dorothy/cut-weapon-concepts.jpg', caption: 'Mop concept: its modules changed the style and range of the melee swing, from a wide greatsword sweep to a long spear thrust.' }
                        ]
                    }
                ]
            },
            {
                role: 'Game Producer',
                points: [
                    'Coordinated a core team of 20 developers that <b>grew to 40 in critical phases</b> over a 10-month development cycle, leading the weekly cross-departmental meetings to unblock the team.',
                    'Built the <b>monthly planning</b> following an Agile methodology: broke every feature down into tasks and pipelines, assigned them and tracked their progress end to end with <b>Notion databases</b>.',
                    'Ran the Steam launch: store page, Steamworks setup and a 4-week pre-launch campaign with <b>550+ wishlists</b>, leading to <b>34,600+ units distributed and 84% positive reviews</b>.'
                ],
                // page: tarjeta grande (banner) a la ficha con todo el trabajo de produccion, debajo de los puntos del rol
                page: 'dorothy-production',
                highlights: [
                    ['Team scaling', 'Set up communication pipelines so the team could double in size without losing alignment.'],
                    ['Risk mitigation', 'Planned backup solutions for critical technical features, like procedural generation, to protect the deadlines.']
                ]
            },
            {
                role: 'UI Artist',
                points: [
                    "Designed the game's <b>HUD, menus and visual feedback</b> in Procreate and Illustrator, with an arcade, comic-book feel.",
                    'Created <b>high-contrast icons and graphic assets</b> that stay readable during fast, chaotic combat.',
                    'Iterated on the UI layouts based on <b>playtest feedback</b> to maximise clarity.'
                ],
                // groups: galerias con titulo. tiles: true = piezas sueltas en miniatura (sin recortar, sobre fondo oscuro)
                groups: [
                    {
                        title: 'HUD evolution',
                        images: [
                            { src: "assets/dorothy/ui-hud-sketches.jpg", caption: "<b>1 · Sketches.</b> First ideas for health, timer, dirtiness meter and weapon cooldown." },
                            { src: "assets/dorothy/dev-hud.jpg", caption: "<b>2 · First HUD concept.</b> Early in-engine version: hearts, timer, room minimap and consumables." },
                            { src: "assets/dorothy/ui-final-hud.jpg", caption: "<b>3 · Final HUD.</b> Released version: Dorothy's portrait and energy bar, ornate minimap and timer." }
                        ]
                    },
                    {
                        title: 'Screens',
                        images: [
                            { src: "assets/dorothy/ui-level-select.jpg", caption: 'Level select: grade seals, stars and locked levels.' },
                            { src: "assets/dorothy/ui-loadout-chest.jpg", caption: 'Final weapon selection screen: the cleaning chest with attack, clean and special slots.' },
                            { src: "assets/dorothy/ui-dialogue-layout.jpg", caption: 'Dialogue box layout and positioning reference.' },
                            { src: "assets/dorothy/dev-item-pickup.jpg", caption: 'Early version of the new weapon screen, before the final chest.' },
                            { src: "assets/dorothy/ui-results-sketches-1.jpg", caption: 'Results screen: first layout sketches.' },
                            { src: "assets/dorothy/ui-results-sketches-2.jpg", caption: 'Results screen: iterations for good and bad grades.' }
                        ]
                    }
                ],
                // page: tarjeta grande (banner) a la ficha con toda la UI del juego, debajo de los puntos del rol
                page: 'dorothy-ui',
                highlights: [
                    ['HUD readability', 'Balanced the cleaning meters, health and timer so they stay clear at high speed.'],
                    ['Style cohesion', "Custom pop-art UI components matching the game's comic-book look."]
                ]
            }
        ]
    },
    {
        id: 'diescend', kind: 'jam', year: '2026', title: 'Diescend',
        banner: 'assets/images/diescend-banner.jpg', logo: 'assets/images/diescend-logo.png',
        heroLogo: 'assets/diescend/brand-logo.png',   // logo grande (con la torre de dados) solo para la cabecera de la ficha
        // mismo esquema de etiquetas que Dorothy's Job: tipo de proyecto · genero · motor
        tags: ['Game Jam', 'Roguelike Dice Strategy', 'Godot'],
        jam: 'GMTK Game Jam 2026',   // proyecto de jam: sale un sello en la ficha y "JAM" en los banners
        summary: 'Descend the tower betting on dice battles and beating members of your old mafia gang.',
        dialogue: "Dice, a tower and an old mafia gang. I made it for GMTK Jam and it got into the top 1000 of 10.6k entries!",
        links: [
            { text: 'Play on itch.io', url: 'https://c4lipo.itch.io/diescend' }
        ],
        facts: [
            ['Genre', 'Roguelike · Dice strategy'],
            ['Engine', 'Godot'],
            ['Team', '7 people: programming, 3D art, 2D art, music and design'],
            ['Platform', 'PC (itch.io)'],
            ['Development', '96 hours (July 22 – 26, 2026)'],
            ['My roles', 'Game Designer · Producer'],
            ['Context', 'Game developed for GMTK Game Jam 2026'],
            ['Extra', 'Jam theme: "Count Down"<br>Result: Top 1000 out of 10,600+ entries']
        ],
        about: "Diescend is a roguelike dice duel built around the jam's theme, <b>Count Down</b>. You play a former high-ranking member of a mafia that burned down your house and your family, and you return to their tower months later, very much alive.<br><br>Floor by floor you descend, facing your old comrades at the table: before each clash you bet on whether your die will win or lose, and every successful bet counts your dice down. The first to run out of dice wins. Major Arcana tarot cards twist the rules of every match, a revolver settles the disputes and, as the mafia's motto goes, <i>\"Fortune is a sore loser\"</i>.",
        // proyecto de jam: un solo bloque con lo que hice, sin separar por roles
        youtube: 'g-0P1xMQ0z0', youtubeLabel: 'Development: from prototype to final build',   // video largo (columna derecha)
        contributions: [
            {
                role: 'What we did',
                intro: "We built the whole game around the theme, <b>Count Down</b>, on two levels. In every clash both dice lose value at the same time, <b>counting down</b> until only one is left standing, and that is how each round is scored. And the whole run is a countdown of floors: you <b>descend the tower from floor 10 to the exit at floor 0</b>, with every floor harder than the last.<br><br>As the team's designer and producer, my part of it was:",
                points: [
                    '<b>Produced the project</b>: scope, task planning in Trello and coordination of a 7-person team during the jam.',
                    'Designed the <b>core dice duel</b> and the phases of every round.',
                    '<b>Balanced the progression</b> floor by floor: dice per match, dice per round, number of Arcana and probability tables for dice faces and special marks.',
                    'Designed the <b>Major Arcana modifiers</b>, the tutorial flow and the full game flowchart, from the main menu to the ending.',
                    'Defined the <b>table layout and its interactions</b>: hover and click states for dice, tarot cards and the revolver.',
                    'Co-created the <b>lore</b> of the tower and its characters, and made the <b>logo, 2D pieces and itch.io page art</b>.'
                ],
                // video del desarrollo: del prototipo a la version final (se ve dentro del bloque, sin autoplay)
                video: { id: 'PdDLwc49NnU', title: 'Presentation trailer', caption: 'The short presentation trailer of the game. You can see the dice counting down as they clash.' },
                groups: [
                    {
                        // fit: true = cada imagen entera, con su proporcion (r = ancho / alto), sin recortes
                        title: 'Design on Miro',
                        fit: true,
                        images: [
                            { src: 'assets/diescend/miro-overview.jpg', r: 3.1, caption: 'Theme, core dice mechanics and the Arcana modifiers.' },
                            { src: 'assets/diescend/miro-dice-generation.jpg', r: 1.52, caption: 'Dice generation: probability of each die and mark, floor by floor.' }
                        ]
                    },
                    {
                        title: 'Branding',
                        tiles: true,
                        images: [
                            { src: 'assets/diescend/brand-logo.png', caption: 'Logo' },
                            { src: 'assets/diescend/brand-title.png', caption: 'Title' },
                            { src: 'assets/diescend/brand-tower.png', caption: 'Tower icon' },
                            { src: 'assets/diescend/brand-dice-icon.png', caption: 'Dice icon' },
                            { src: 'assets/diescend/brand-ornament-top.png', caption: 'Page ornament' },
                            { src: 'assets/diescend/brand-ornament-bottom.png', caption: 'Closing ornament' }
                        ]
                    },
                    {
                        title: 'itch.io page',
                        fit: true,
                        images: [
                            { src: 'assets/diescend/itch-cover.jpg', r: 1.26, caption: 'Cover with the game logo.' },
                            { src: 'assets/diescend/itch-thumbnail.png', r: 1.26, caption: 'Thumbnail.' },
                            { src: 'assets/diescend/cast-banner.jpg', r: 3.48, caption: 'Cast banner.' }
                        ]
                    },
                    {
                        // light: miniaturas sobre fondo claro (los personajes estan dibujados sobre blanco)
                        title: 'The cast · art by the team',
                        tiles: true,
                        light: true,
                        images: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => ({ src: `assets/diescend/char-${n}.jpg` }))
                    }
                ],
                note: 'The characters were drawn by the 2D and 3D artists of the team; I composed them into the banners and the itch.io page.'
            }
        ],
        screenshots: ['assets/diescend/final-1.jpg', 'assets/diescend/final-2.jpg', 'assets/diescend/final-3.jpg'],
        shotsFirst: true   // las capturas finales van justo despues de la lista, antes del video y del Miro
    },
    {
        id: 'guard-my-hive', kind: 'game', dev: true, year: '2026', title: 'Guard My Hive',
        // Proyecto sin anunciar: solo se ensena lo basico (sin presupuesto, nombres, calendario ni lista de fichas)
        banner: 'assets/images/guard-my-hive-banner.jpg', logo: 'assets/guard-my-hive/logo.png', logoZoom: 1.15, squareLogo: true,
        tags: ['Game (In development)', 'Tower Defense with Auto-chess mechanics', 'Unity'],
        summary: 'Defend Queen Beeatriz from waves of wasps: buy, merge and place your pieces on a hexagonal hive, then watch them fight.',
        dialogue: "Fresh stock, I haven't even released it yet! Tower defense with auto-chess... and bees. Bzz!",
        links: [
            { text: 'Visit the project page', url: 'https://mochuelogames.github.io/Hive' }
        ],
        facts: [
            ['Genre', 'Tower defense · Auto-chess'],
            ['Engine', 'Unity'],
            ['Team', 'Mochuelo Games (10 devs)'],
            ['Platform', 'PC (Steam)'],
            ['My roles', 'Producer · UX Designer & UI Artist · Game Designer'],
            ['Context', 'Game project created from scratch']
        ],
        about: "Guard My Hive is a PvE tower defense with auto-chess mechanics. You protect <b>Queen Beeatriz</b> from hordes of wasps from a hive made of hexagonal cells, and if the queen falls, you lose.",
        aboutPoints: [
            '<b>Planning phase</b>: buy, merge and place your pieces on the hexagonal cells of the hive.',
            '<b>Combat phase</b>: the pieces you placed defend the hive on their own against the waves of wasps.',
            '<b>Honey</b>: the currency for everything you buy.',
            '<b>Merging</b>: two equal pieces combine into a stronger, higher-level one.',
            '<b>Synergies</b>: piece classes reward thinking about where each piece goes, not just which ones you own.'
        ],
        // proyecto sin anunciar: un solo bloque que solo menciona mis roles, sin entrar en detalle
        contributions: [
            {
                role: 'My work on the project',
                // cada punto lleva flecha roja; <b class="sec"> = rol secundario (flecha en azul en vez de rojo)
                points: [
                    "<b>Producer</b>, throughout the whole development since the game concept. I'm in charge of the organisational side of both the project and the studio: I build and maintain the timelines, budgets and deadlines, break the work down into tasks and keep everything tracked and documented with Excel, Asana, ClickUp and Notion.",
                    '<b class="sec">UX Designer & UI Artist</b>: the interface of the game and its accessibility.',
                    '<b class="sec">Game Designer</b>: support on the design of the core systems.'
                ],
                groups: [
                    {
                        // row: captura a la izquierda y piezas a la derecha, todo bajo un mismo apartado
                        title: 'Sneak peek',
                        row: [
                            {
                                // wip: true = marca de agua "Work in progress · Not final" encima de la imagen (sin pie de foto a proposito)
                                title: 'In-game',
                                fit: true,
                                images: [ { src: 'assets/guard-my-hive/wip-combat.jpg', r: 1.33, wip: true, alt: 'Combat phase of Guard My Hive' } ]
                            },
                            {
                                // badge: logo del juego en la esquina de cada pieza; wip: etiqueta "WIP · Not final" en cada una
                                title: 'Characters, enemies & pieces · art by the team',
                                tiles: true,
                                badge: 'assets/guard-my-hive/logo.png', wip: true,
                                images: [
                                    { src: 'assets/guard-my-hive/queen.png', caption: 'Queen Beeatriz · the queen you protect' },
                                    { src: 'assets/guard-my-hive/enemy.png', caption: 'Wasp · base enemy' },
                                    { src: 'assets/guard-my-hive/tower-forge.png', caption: 'Forge · piece' },
                                    { src: 'assets/guard-my-hive/tower-honey-cannon.png', caption: 'Honey Cannon · piece' },
                                    { src: 'assets/guard-my-hive/tower-telescope.png', caption: 'Telescope · piece' }
                                ]
                            }
                        ]
                    }
                ],
                note: 'More about my work on the project once the game is announced. Stay tuned!'
            }
        ]
    },
    {
        // Nacio de mi TFG y ahora se desarrolla con la URJC. Banner provisional sacado de un video del juego y logo provisional.
        // Texto contrastado con la memoria del TFG.
        id: 'crisis-sim', kind: 'game', dev: true, year: '2026', title: 'Crisis Sim Game',
        banner: 'assets/images/crisis-sim-banner.jpg', logo: 'assets/crisis-sim/logo.png',
        thumb: 'assets/images/crisis-sim-thumb.jpg',   // imagen del banner de la portada: recortada para que el personaje quede a la derecha
        tags: ['Game (In development)', '2.5D Crisis Management Simulation', 'Unreal Engine 5'],
        role: 'Game Designer & Developer',
        summary: 'A 2.5D serious game that puts you in charge of a crisis cabinet: gather fragmented reports, race the clock and make the calls that decide how the crisis ends.',
        dialogue: "This one started as my Final Degree Project, got Honours... and now it's being developed together with URJC!",
        // la memoria del TFG (en espanol), para descargar desde la ficha. atEnd: boton al final de la ficha
        links: [
            { text: 'Download my TFG · PDF in Spanish', url: 'pdf/Juan%20Antonio%20Calero%20-%20TFG%20(Spanish).pdf', atEnd: true, download: true }
        ],
        facts: [
            ['Genre', 'Serious game · Crisis management simulation · 2.5D'],
            ['Engine', 'Unreal Engine 5 (Blueprints)'],
            ['Team', 'Solo developer'],
            ['Platform', 'PC'],
            ['My roles', 'Game Designer · Developer'],
            ['Context', 'Serious game created from my Final Degree Project: <i>"Design and Development of a Video Game Focused on Problem-Solving and Decision-Making in Crisis Situations"</i>'],
            ['Extra', 'Part of a research project with URJC']
        ],
        about: "A serious game about making critical decisions under pressure. The gameplay tries to convey the atmosphere of a crisis environment: through a series of questions and actions, you try to contain the damage before the situation spirals out of control.<br><br>The game uses a set of mechanics to portray different cases, each with its own approach, but the core ones are:",
        aboutPoints: [
            '<b>Talk</b> to each character to learn what they know about the current issue.',
            '<b>Manage your time</b> and decide where you want to spend it.',
            '<b>Take notes</b> of the most relevant information.',
            '<b>Make your call</b> on the problem and carry on with the consequences.'
        ],
        contributions: [
            {
                role: 'Game Design',
                intro: 'I designed the whole game: the model behind every crisis, the mechanics and the narrative structure of its cases.',
                points: [
                    '<b>Crisis framework</b>: a structure meant to work for any crisis, built on three hidden resources, characters who act as pressure points and a story split into milestones of detection, decision and resolution.',
                    '<b>Opposed characters</b>: in every case, the people around you have clashing priorities (safety, people or reputation), so each conversation pulls you in a different direction.',
                    '<b>Accessible by design</b>: simple mechanics and a limited amount of information, as many of its players may not play video games regularly.',
                    '<b>Early testing</b>: I built a playable narrative prototype in Twine to check the time pressure and the decision trees before moving to Unreal.'
                ],
                highlights: [
                    ['Time as a cost', 'The clock only moves when you talk or act, and it never goes back. Choosing who to listen to is already a decision.'],
                    ['Crisis control meter', 'Small answers nudge it and key decisions swing it, so every line matters and several bad calls in a row end the game.'],
                    ['Notebook', 'It takes the load off your memory: the important information is highlighted in the dialogue and written down for you.']
                ]
            },
            {
                role: 'Development · Unreal Engine 5',
                points: [
                    '<b>Architecture</b>: decoupled Blueprints, with the global state of the crisis (time, tension and notes) centralised in a GameInstance.',
                    '<b>Dialogue system</b>: branching conversations stored in data tables, where each line carries its own time cost, effect on the meter and note for the notebook.',
                    '<b>2.5D look</b>: 2D characters animated with PaperZD inside 3D environments lit with Lumen.'
                ],
                groups: [
                    {
                        // capturas sacadas del video del prototipo, con la marca de agua "Work in progress"
                        title: 'Prototype screenshots · placeholder art and dialogue',
                        images: [
                            { src: 'assets/crisis-sim/wip-dialogue.jpg', wip: true, alt: 'A dialogue with two possible answers', caption: 'Dialogue · your answers move the clock and the tension' },
                            { src: 'assets/crisis-sim/wip-notebook.jpg', wip: true, alt: 'The notebook open over the game', caption: 'Notebook · slides in from the side of the screen' },
                            { src: 'assets/crisis-sim/wip-exploration.jpg', wip: true, alt: 'The character walking around a room', caption: 'Exploration · 2D characters in a 3D space' }
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: 'steadicam', kind: 'jam', year: '2026', title: 'Ready, Steadicam!',
        banner: 'assets/images/steadicam-banner.jpg', logo: 'assets/images/steadicam-logo.png', logoZoom: 1.3,
        tags: ['Game Jam', 'Local Coop Experience', 'Godot'],
        jam: 'Madrid in Game Hack Jam 2026',
        award: '2nd Best Game',   // sello rojo de premio al lado del de la jam
        summary: 'Local coop mini game experience about sightseeing and taking photos!',
        dialogue: "A local co-op photo trip by bus. My team won 2nd best game at the Madrid in Game Hack Jam with it!",
        links: [
            { text: 'Play on itch.io', url: 'https://david-3lm.itch.io/ready-steadicam' }
        ],
        facts: [
            ['Genre', 'Local co-op · Split-screen photography'],
            ['Engine', 'Godot'],
            ['Team', 'Mochuelo Games Jam Team (5 people)'],
            ['Platform', 'PC & browser (itch.io)'],
            ['Development', '48 hours (January 2026)'],
            ['My roles', 'Game Designer · Producer · UI Designer'],
            ['Context', 'Game developed for the Madrid in Game & 42 Madrid Hack Jam'],
            ['Extra', 'Jam theme: "Exploring the City by Bus"<br>Result: 2nd best game award']
        ],
        about: "Ready, Steadicam! is a split-screen local co-op game about sightseeing by bus. You help <b>Labúho</b>, a tourist owl with a camera, take the best possible photos of the city.<br><br>First you pick one of the bus routes, each with its own path and its own set of monuments to photograph. Then <b>one player drives the bus</b> along the route while <b>the other aims Labúho's camera</b> at the monuments and snaps the best shots they can. At the end of the trip, your photos are saved to your PC as a souvenir.",
        // proyecto de jam: un solo bloque con lo que hice, como Diescend
        contributions: [
            {
                role: 'What we did',
                intro: "We read the jam's theme, <b>Exploring the City by Bus</b>, so that riding the bus through the city <b>was the goal itself, not just a way to get somewhere</b>. The trip is the game: a short ride through Madrid where <b>two players share one bus</b>, one at the wheel and the other behind the camera, taking in the sights along the way.<br><br>As the team's designer and producer, my part of it was:",
                points: [
                    '<b>Produced the project</b>: scope and task planning for 48 hours and coordination of a 5-person team.',
                    'Designed the <b>co-op split</b> between driver and photographer, and the controls for each player.',
                    'Designed the <b>bus routes</b> and the monuments to photograph on each one.',
                    'Designed and made the <b>interface and menus</b>.'
                ]
            }
        ],
        screenshots: [
            { src: 'assets/steadicam/final-1.jpg', caption: 'Left side: the driver steers the bus (WASD). Right side: the photographer controls the camera (point & click).' },
            { src: 'assets/steadicam/final-2.jpg', caption: 'The coloured lines mark the route to follow.' },
            'assets/steadicam/final-3.jpg', 'assets/steadicam/final-4.jpg', 'assets/steadicam/final-5.jpg'
        ],
        shotsFirst: true
    },
    {
        // jam de carnaval (Madrid in Game Hack Jam, 8a edicion). Logo sacado del banner de itch.io (fondo quitado)
        id: 'serpentina', kind: 'jam', year: '2025', title: 'Serpentina',
        banner: 'assets/images/serpentina-banner.jpg', logo: 'assets/images/serpentina-logo.png',
        tags: ['Game Jam', 'Stealth', 'Unity'],
        jam: 'Madrid in Game Hack Jam 2025',
        summary: 'Stealth game about a black cat who has to steal the sardine at a carnival party!',
        dialogue: "Serpentina: a carnival heist where a black cat steals the sardine right under the guests' noses.",
        youtube: 'kuWbS38aE8E', youtubeLabel: 'Game intro',
        links: [
            { text: 'Play on itch.io', url: 'https://portaminas.itch.io/serpentina' }
        ],
        facts: [
            ['Genre', 'Stealth'],
            ['Engine', 'Unity'],
            ['Team', 'Mochuelo Games Jam Team (5 people)'],
            ['Platform', 'PC & browser (itch.io)'],
            ['Development', '48 hours (February 2025)'],
            ['My roles', 'Game Designer · Producer'],
            ['Context', 'Game developed for the Madrid in Game & 42 Madrid Hack Jam (8th edition)'],
            ['Extra', 'Jam theme: "Madrid Carnival"']
        ],
        about: "Serpentina is a stealth game set during a carnival party. You play as <b>Serpentina</b>, a black cat who has to <b>steal the sardine</b> and get back safe and sound <b>without being seen by the party guests</b>.<br><br>We went for a <b>2.5D style</b>: Serpentina and the guests are <b>2D characters</b> placed in a 3D space, and the <b>isometric point of view</b> gives the illusion of depth.",
        contributions: [
            {
                role: 'What we did',
                intro: "The jam's theme was <b>Madrid Carnival</b>, so we built the game around one of the most typical carnival traditions in Spain: <b>the Burial of the Sardine</b> (<i>El Entierro de la Sardina</i>). We turned it into a heist: instead of burying the sardine, a cat sneaks in to steal it.<br><br>As the team's designer and producer, my part of it was:",
                points: [
                    '<b>Game design</b>: turning the theme into a stealth game, with the cat sneaking past the party guests to steal the sardine and escape.',
                    '<b>Production</b>: planning the tasks and coordinating the 5-person team during the jam.'
                ]
            }
        ],
        screenshots: [
            'assets/serpentina/comic.jpg', 'assets/serpentina/gameplay-1.jpg', 'assets/serpentina/gameplay-2.jpg',
            'assets/serpentina/defeat.jpg', 'assets/serpentina/title-miau.gif'
        ],
        shotsFirst: true
    },
    {
        id: 'walking-time', kind: 'game', year: '2024', title: 'Walking Time',
        banner: 'assets/images/walking-time-banner.jpg', logo: 'assets/images/walking-time-logo.png',
        tags: ['Game', 'Educational & Resource management', 'Unity'],
        summary: 'Educational strategic puzzle game about excentric characters exploring an island!',
        dialogue: "An educational puzzle game full of eccentric island explorers. A classic of the shop!",
        youtube: 'qXOSwkCCDKc', youtubeLabel: 'Trailer',
        links: [
            { text: 'Play on itch.io · In Spanish', url: 'https://blurreddevs.itch.io/walking-time' }
        ],
        facts: [
            ['Genre', 'Educational · Resource management · Puzzle'],
            ['Engine', 'Unity'],
            ['Team', 'Blurred (5 people)'],
            ['Platform', 'Browser & mobile (itch.io)'],
            ['Development', 'One semester (final year of my degree)'],
            ['My roles', 'Producer · Game Designer · 2D Artist'],
            ['Context', 'University course on web games made to boost computational thinking in kids'],
            ['Extra', 'The game is only available in Spanish']
        ],
        about: "Walking Time puts you in charge of an expedition team: a group of adventurers from very different backgrounds, each with their own reason to explore a fantastic island full of wonders. You make the calls: <b>who goes on each trip, which path to take</b> and how to solve the puzzles and challenges the team runs into along the way.<br><br>The game grew out of the feeling of going on a trip with a group of friends: exploring somewhere new, facing whatever comes up and getting to know each other better. Everyone is different, but they complement each other to reach the end together, as a team.",
        aboutPoints: [
            '<b>Build your team</b>: pick four adventurers, each with their own energy and special abilities.',
            '<b>Plan the route</b> across the island map and manage your energy, water and gold.',
            '<b>Challenges</b>: small puzzles such as fixing a radio, finding a hidden object or escaping a maze.',
            '<b>Events and camps</b>: make choices with consequences, then rest and refill at the campfire.'
        ],
        contributions: [
            {
                role: 'My work on the project',
                intro: "Walking Time was my <b>first experience as a producer</b>, and the project where I learned what the role is really about. I also came up with the original idea, designed the core of the game and made most of its art.",
                points: [
                    'Came up with the <b>original concept</b>: a <b>procedurally generated island map</b> in the style of roguelikes like Slay the Spire, with its own rules and restrictions for each type of tile.',
                    'Designed the <b>abilities of every character</b> and the <b>balance</b> of each tile, puzzle and adventurer, and wrote the different <b>events</b> the team runs into on the island.',
                    '<b>Produced the project</b>: I was responsible for its status and planning in front of the teachers, and organised and assigned the team\'s tasks on <b>Trello</b>.',
                    '<b>Published the game on itch.io</b> and made the <b>printed postcards</b> with a QR code to play it.',
                    'As 2D artist, made <b>all the backgrounds, cards, sprites and map tiles</b>, plus the <b>parallax effect</b> of the screens. The original character designs are by the other artist, but I also drew several of their sprites.'
                ],
                groups: [
                    {
                        title: 'Screens',
                        images: [
                            { src: 'assets/walking-time/screen-title.jpg', caption: 'Title screen.' },
                            { src: 'assets/walking-time/screen-team.jpg', caption: 'Team selection.' },
                            { src: 'assets/walking-time/anim-parallax-cueva.gif', caption: 'Parallax background of the cave puzzle: four layers (waterfalls, cave, light beams and crystals) moving at different speeds.' }
                        ]
                    },
                    {
                        title: "The adventurer's guide",
                        images: [
                            { src: 'assets/walking-time/book-cover.jpg', caption: 'The in-game guide book that explains every part of the game.' },
                            { src: 'assets/walking-time/book-adventurers.jpg', caption: 'Adventurers: each one with their own card, energy and ability.' },
                            { src: 'assets/walking-time/book-puzzle.jpg', caption: 'Puzzles: how each challenge works.' }
                        ]
                    },
                    {
                        title: 'Character cards',
                        tiles: true,
                        images: [
                            { src: 'assets/walking-time/card-berenjeno.png', caption: 'Berenjeno' },
                            { src: 'assets/walking-time/card-japaro.png', caption: 'Dr. Jáparo' },
                            { src: 'assets/walking-time/card-fausto.png', caption: 'Fausto' },
                            { src: 'assets/walking-time/card-mirabel.png', caption: 'Mirabel' },
                            { src: 'assets/walking-time/card-seta-zeta.png', caption: 'Seta Zeta' },
                            { src: 'assets/walking-time/card-berenjeno-back.png', caption: 'Card back' }
                        ]
                    },
                    {
                        title: 'Map tiles and animations',
                        tiles: true,
                        images: [
                            { src: 'assets/walking-time/anim-casilla-laberinto.gif', caption: 'Maze challenge' },
                            { src: 'assets/walking-time/anim-casilla-mezcla.gif', caption: 'Mix challenge' },
                            { src: 'assets/walking-time/anim-casilla-evento.gif', caption: 'Event' },
                            { src: 'assets/walking-time/anim-casilla-hoguera.gif', caption: 'Camp' },
                            { src: 'assets/walking-time/anim-hoguera-berenjeno.gif', caption: 'Berenjeno at camp' },
                            { src: 'assets/walking-time/anim-hoguera-fausto.gif', caption: 'Fausto at camp' }
                        ]
                    },
                    {
                        title: 'Promotion',
                        images: [
                            { src: 'assets/walking-time/promo-poster.jpg', caption: 'Poster.' },
                            { src: 'assets/walking-time/promo-postcard.jpg', caption: 'Printed postcards with a QR code to play the game.' }
                        ]
                    }
                ]
            }
        ],
        screenshots: ['assets/walking-time/final-1.jpg', 'assets/walking-time/final-2.jpg', 'assets/walking-time/final-3.jpg', 'assets/walking-time/final-5.jpg']
    },
    {
        // Cosas sueltas que no son un unico proyecto. Sin "banner" ni logo: fondo de trama y el titulo en texto.
        // Sin "year": no sale la fecha. shelfTags: el texto de arriba del banner en la vista de todos los proyectos.
        // subs: los trabajos que salen como submenu (banners finos) dentro de la ficha; cada uno es un proyecto con parent: 'misc'.
        id: 'misc', kind: 'misc', title: 'UI/UX & Other Work', subtitle: 'Various works',
        bannerTitle: 'UI/UX', bannerSub: '& Other Work',   // en su banner: titulo corto y el resto en la cinta
        tags: ['UI/UX', 'Game concepts', 'Documentation'],
        banner: 'assets/misc/misc-banner.jpg',   // collage: HUD de Nexus Legends y mapa de Nine Tails (en la estanteria y en la cabecera de su ficha)
        heroNoTags: true, funTitle: true,   // cabecera de la ficha sin etiquetas y titulo con la letra de su banner
        shelfTags: 'UI/UX · Game concepts · Documentation',
        summary: 'Smaller works that are not a single project: interfaces, HUDs and game concepts.',
        dialogue: "A bit of everything: interfaces, HUDs and game concepts I've worked on outside my main projects. Pick one!",
        aboutTitle: 'About',
        about: "A collection of the smaller pieces of work I've done that don't belong to a single project: complete interface systems, early game concepts and design documentation.",
        subs: ['dorothy-ui', 'nexus-legends', 'nine-tails']
    },
    {
        // zona Production: se entra desde el boton de la barra. navOnly: no sale como banner en Projects.
        // Para anadir otro trabajo de produccion: una ficha con parent: 'production' y su id en subs.
        id: 'production', kind: 'misc', navOnly: true, title: 'Production',
        tags: ['Production', 'Planning', 'Team management'],
        banner: 'assets/dorothy/final-3.jpg',
        heroNoTags: true, funTitle: true,
        summary: 'My work as a producer: planning, sprints, scope and team coordination.',
        dialogue: "This is how I get games finished: planning, sprints, scope and a lot of talking to people. Take a look!",
        aboutTitle: 'About',
        about: "My work as a game producer: how I plan a project, organise the team, track the progress and keep the scope under control, from the first concept to launch.",
        subs: ['dorothy-production'],
        // soon: bloques sin enlace de trabajos que aun no se pueden ensenar (Guard My Hive esta sin anunciar).
        // Cuando tenga su ficha: borrar de aqui y anadir su id en subs
        soon: [{ title: 'Guard My Hive', logo: 'assets/guard-my-hive/logo.png', logoTag: 'PRODUCTION', banner: 'assets/images/guard-my-hive-banner.jpg', text: 'Coming soon' }]
    },
    {
        // produccion de Dorothy's Job (cuelga de la zona Production; la ficha del juego enlaza aqui desde su bloque de Game Producer).
        // Hecha a partir del Notion del proyecto (fuera del repo), sin nombres del equipo
        id: 'dorothy-production', parent: 'production', kind: 'game', year: '2025', title: "Dorothy's Job · Production",
        banner: 'assets/dorothy/final-2.jpg', logo: 'assets/images/dorothy-logo.png',
        logoTag: 'PRODUCTION',
        tags: ['Producer', 'Roadmap, sprints & scope', 'Out on Steam'],
        subLine: 'Roadmap, sprints, scope and the team system',
        summary: "How we produced Dorothy's Job: roadmap, milestones, sprints and scope.",
        dialogue: "The production side of Dorothy's Job: how we planned it, tracked it and got it to Gold.",
        aboutTitle: 'Project context',
        about: "From December to March I was the <b>only producer</b> on the project: I ran the concept phase, from choosing the idea to the first scope, and set up the team for the First Playable. From March on I shared production with <b>three other producers</b>: together we designed the system the team worked with (roadmap, sprints, daily reports, priorities and meetings), and I could put more of my time into game design. Everything below is rebuilt from our Notion workspace, without the names of the team.",
        links: [ { text: 'See the full game page', project: 'dorothy', inAbout: true } ],
        facts: [],   // sin franja de datos: el contexto ya lo cuenta todo
        // blocks: secciones de produccion montadas en la propia pagina (texto y cuadros, sin imagenes).
        // Tipos: timeline, cards, checklist, gantt, bars, priorities, scope, numbers. Los pinta prodBlock() en index.html
        blocks: [
            { title: 'Roadmap', kicker: "Production · Dorothy's Job", sub: 'From idea to Gold', type: 'timeline', items: [
                // [fecha, hito, nota, 'phase' si es una etapa y no un dia]
                ['Dec – Mar', 'Concept phase', 'Solo producer', 'phase'],
                ['Apr 24', 'First Playable'],
                ['Jun 21', 'Madrid Otaku', 'Our first event, with a pre-alpha build'],
                ['Jul 10', 'Alpha'],
                ['Jul 31', 'Alpha 2.0'],
                ['Aug 28', 'Pre-Beta'],
                ['Sep 11', 'Beta'],
                ['Oct 2', 'Gold'],
                ['Dec 12', 'BIG Conference', 'Bilbao · Finalist, Best University Game']
            ] },
            { type: 'cards', items: [
                { tag: 'December – March', title: 'Solo producer', points: [
                    'Ran the concept phase on my own: idea selection, pitch and first scope of the game.',
                    'Prepared the team and the workspace for the First Playable.' ] },
                { tag: 'From March', title: 'Production team of 4', points: [
                    'Shared production with three other producers.',
                    'Together we designed the system: sprints, daily reports, epics and weekly meetings.',
                    'With the load shared, I could focus more on game design.' ] }
            ] },
            { title: 'What each milestone needs', intro: 'Before a milestone we listed what every department had to deliver. This is the checklist for the <b>First Playable</b>.', type: 'checklist', items: [
                // '!' delante = quedo sin marcar
                ['Design', ['Core mechanics validated', 'Metrics established', 'Systems documentation', 'Game scope', 'Level design & beat chart plan', 'First Playable blockout']],
                ['Art', ['Art bible', 'Key art', 'Character, environment & enemy concepts', 'Pipeline test in Unreal', 'Placeholder naming for design', 'Game and studio logo', 'Beauty corner']],
                ['Programming', ['Dorothy: movement and 2 weapons', 'Enemies: AI and dirt', 'Basic UI, camera, win / lose', 'Research: dirt, saving, procedural', 'Documentation', 'Git and build protocols']],
                ['Production', ['Mandate and sprints organised', 'Team organised by department', 'Production tools in use', 'Game and studio name chosen', 'Social media plan', '!Events calendar', '!Timeline', '!Pitch articulated']]
            ] },
            // gantt: cada persona es [nombre, [filas]]; cada tarea es [primer dia, ultimo dia, texto, tipo]. Tipos: work, check, qa
            { title: 'Planning by department', intro: 'Every department had its own timeline inside the sprint. This is a <b>simplified recreation of our Gantt chart</b>, showing roughly what a sprint looked like in June, with the names of the team removed.', type: 'gantt', name: 'Design · Sprint 9', month: 'June 2025',
                days: ['06', '09', '10', '11', '12', '13', '16', '17', '18', '19'], rows: [
                ['Designer 1', [[[2, 5, 'Enemy buffs from dirt', 'work']], [[2, 5, 'Controls QA', 'qa']]]],
                ['Me', [[[2, 5, 'Enemy & gimmick metrics', 'work'], [6, 9, 'Beat chart pacing review', 'check']], [[2, 5, 'QA', 'qa']]], 'me'],
                ['Designer 2', [[[2, 5, 'Cursed rooms documentation', 'work'], [6, 9, 'Game feel check', 'check']], [[2, 5, 'Madrid Otaku level design', 'work'], [6, 9, 'Input check', 'check']]]],
                ['Designer 3', [[[2, 5, 'Camera check', 'check'], [6, 9, 'Content lock check', 'check']], [[2, 5, 'QA', 'qa'], [6, 9, 'Save system', 'work']]]],
                ['Designer 4', [[[2, 5, 'Narrative pacing check', 'check'], [6, 9, 'Alpha content check', 'check']], [[2, 5, 'Narrative reasons for systems', 'work'], [6, 9, 'Gameplay blockout review', 'check']]]],
                ['Designer 5', [[[2, 5, 'QA pages and reports', 'work'], [6, 9, 'Layout 1 QA', 'qa']], [[2, 5, 'Madrid Otaku level design', 'work'], [6, 9, 'Art blockout review', 'check']]]]
            ] },
            { type: 'gantt', name: 'Programming · Sprint 10', month: 'June – July 2025', legend: true,
                days: ['23', '24', '25', '26', '27', '30', '01', '02', '03', '04', '07', '08', '09'], rows: [
                ['Programmer 1', [[[1, 5, 'Procedural rules review', 'check'], [6, 10, 'Room collision improvements', 'work'], [11, 13, 'QA', 'qa']], [[1, 5, 'Enemy buffs from dirt', 'work'], [6, 8, 'Dirt models', 'work']]]],
                ['Programmer 2', [[[1, 5, 'UI and focus review', 'check'], [6, 10, 'Consumables review', 'check'], [11, 13, 'QA', 'qa']], [[1, 5, 'SFX implementation', 'work'], [6, 10, 'Consumable models', 'work'], [11, 13, 'SFX implementation', 'work']]]],
                ['Programmer 3', [[[1, 5, 'State system', 'work'], [6, 10, 'Visual feedback', 'work'], [11, 13, 'QA', 'qa']], [[6, 8, 'VFX models', 'work']]]],
                ['Programmer 4', [[[1, 5, 'Procedural rules review', 'check'], [6, 8, 'Melee special ability', 'work'], [9, 10, 'QA', 'qa'], [11, 13, 'Menu manager review', 'check']], [[4, 5, 'Build', 'work'], [6, 8, 'Moppressor update', 'work'], [9, 10, 'Build', 'work'], [11, 13, 'Build', 'work']]]],
                ['Programmer 5', [[[1, 5, 'Dorothy animations', 'work'], [6, 10, 'Dorothy animations', 'work'], [11, 13, 'QA', 'qa']], [[6, 10, 'Dialogues between levels', 'work'], [11, 13, 'Weapon models', 'work']]]],
                ['Programmer 6', [[[1, 5, 'Washee & Flashee update', 'work'], [6, 8, 'Special attack charge', 'work'], [9, 10, 'QA', 'qa'], [11, 13, 'QA', 'qa']]]],
                ['Programmer 7', [[[1, 5, 'Camera and fog of war fix', 'work'], [6, 10, 'Minimap review', 'check'], [11, 13, 'QA', 'qa']]]],
                ['Programmer 8', [[[1, 5, 'Damage type system', 'work'], [6, 10, 'Visual feedback', 'work'], [11, 13, 'QA', 'qa']], [[6, 10, 'Hygiene stations', 'work']]]]
            ] },
            { title: 'Sprint tracking', intro: 'Tasks planned in each sprint and how many of them we closed. The first ones carried up to 81 tasks; the last one before the Alpha had 23 and closed at 100%.', type: 'bars', items: [
                // [sprint, tareas, % completado]
                ['S02', 81, 84], ['S03', 68, 88], ['S04', 66, 95], ['S05', 41, 63], ['S06', 39, 56], ['S07', 42, 64], ['S08', 42, 60], ['S09', 19, 68], ['S10', 23, 100]
            ] },
            { title: 'Prioritising for the Alpha', intro: 'Every feature got a priority and a sub-priority (a, b, c), so each department knew what to do first. Tasks were estimated in <b>effort points</b>, with 20 points a week as the reference.', type: 'priorities', items: [
                ['ASAP', [['Feather duster', 'a'], ['Flush Flush', 'a'], ['Beauty corner', 'a'], ['Dorothy', 'a'], ['Dust Bunny', 'a'], ['Slime', 'a'], ['Dirt', 'a'], ['Interaction', 'a'], ['Layout', 'a'], ['Vacuum cleaner', 'b'], ['Mop', 'b'], ['Camera', 'b'], ['Goblin', 'b'], ['Living room', 'b'], ['Victory / defeat', 'b'], ['Controls', 'c'], ['Hall / hub', 'c']]],
                ['Soon', [['Kitchen', 'a'], ['Special abilities', 'a'], ['Spawn', 'a'], ['Shop', 'a'], ['Consumables', 'b'], ['HUD', 'b'], ['Modules', 'b'], ['Enemy variations', 'b'], ['Bathroom', 'c'], ['Gimmicks', 'c']]],
                ['Not in a hurry', [['Dialogues', 'a'], ['Bedroom', 'a'], ['Menus', 'a'], ['Gorch', 'b'], ['Dark Lord', 'b'], ['Save system', 'c']]],
                ['Any time', [['Dining room', 'a'], ['Library', 'b'], ['Attic', 'c']]]
            ] },
            { type: 'scope', items: [
                ['Core', 'What the Alpha had to have', ['Weapons', 'Enemies', 'Consumables', 'Hub', 'Procedural generation', 'Camera', 'Dash', 'Dialogues between levels', 'Liquid dirt and dust', 'Fog of war', 'Enemy buffs from dirt', 'Fourth room']],
                ['A', 'Next in line', ['Special attacks', 'Oozer variation', 'Dust Bunny variation', 'Specific gimmicks', 'Elites', 'Minimap', 'End-of-level grade']]
            ] },
            { title: 'How the team worked', intro: 'Everything lived in Notion: big features were split into tasks, tasks went into sprints, and each department reported its progress.', type: 'numbers', items: [
                ['41', 'epics'], ['441', 'tasks'], ['9', 'sprints tracked'], ['120', 'daily reports']
            ] },
            { type: 'cards', items: [
                { tag: 'Meetings', title: 'Weekly rhythm', points: [
                    '<b>Monday:</b> department spokespeople with the project coordinator, then the general meeting with the whole team.',
                    '<b>Wednesday:</b> check-in with the coordinator, task review and upcoming events.',
                    '<b>Every two weeks:</b> game review with external reviewers.' ] },
                { tag: 'New members', title: 'Onboarding', points: [
                    'A welcome document with how the team was organised, the tools and the meetings.',
                    'A spokesperson per department, rotating every two weeks.',
                    'Production as the contact point for any general question.' ] }
            ] }
        ]
    },
    {
        // trabajo de UI/UX & Other Work (parent): toda la UI de Dorothy's Job en modo galeria. La ficha del juego enlaza aqui
        // desde su bloque de UI Artist. Laminas en assets/dorothy-ui/*.jpg y piezas sueltas en assets/dorothy-ui/pieces/
        id: 'dorothy-ui', parent: 'misc', kind: 'misc', year: '2025', title: "Dorothy's Job · UI/UX",
        banner: 'assets/dorothy/ui-level-select.jpg', logo: 'assets/images/dorothy-logo.png',
        logoTag: 'UI',   // "UI" grande junto al logo, para que no se confunda con la ficha del juego
        tags: ['UI Artist', 'HUD, menus & screens', 'Out on Steam'],
        subLine: '2025 · UI Artist · HUD, menus & screens of a game out on Steam',
        summary: "The whole interface I made for Dorothy's Job: HUD, menus, screens and every piece in between.",
        dialogue: "Dorothy's Job, but only the UI: every screen I designed, from the first sketches to what shipped on Steam.",
        card: [
            ['Project', "Dorothy's Job"],
            ['Work done', 'UI Artist · HUD · Menus & screens'],
            ['Context', 'Commercial game out on Steam (40-person team)']
        ],
        aboutTitle: 'Project context',
        about: "Dorothy's Job is a twin-stick shooter where you clean the mess instead of destroying it, released on Steam. Besides designing mechanics and producing, I was the <b>UI Artist</b>: I designed the <b>HUD, menus, screens and visual feedback</b> in Procreate and Illustrator, with an arcade, comic-book feel.<br><br>Everything had to stay readable in the middle of chaotic combat, so every screen went through sketches, mockups and playtest feedback before reaching the final version.",
        links: [ { text: "See the full game page", project: 'dorothy', inAbout: true } ],
        gallery: [
            { title: 'HUD', intro: 'From the first wireframe to the released HUD.', fit: true, images: [
                { src: 'assets/dorothy-ui/hud-1.jpg', r: 1.4045, alt: 'HUD layout wireframe' },
                { src: 'assets/dorothy-ui/hud-2.jpg', r: 1.4045, alt: 'First HUD sketches' } ] },
            { fit: true, images: [
                { src: 'assets/dorothy-ui/hud-3.jpg', r: 1.4045, alt: 'HUD feedback round' },
                { src: 'assets/dorothy-ui/hud-4.jpg', r: 1.4045, alt: 'First in-engine HUD' } ] },
            { fit: true, images: [ { src: 'assets/dorothy-ui/hud-5.jpg', r: 1.4045, alt: 'Final HUD' } ] },
            { title: 'Loadout & weapon chest', intro: 'The screen where you pick your weapons and modules before each level.', fit: true, images: [
                { src: 'assets/dorothy-ui/load-1.jpg', r: 1.4045, alt: 'Loadout sketch' },
                { src: 'assets/dorothy-ui/load-2.jpg', r: 1.4045, alt: 'Weapon chest, first mockup' } ] },
            { fit: true, images: [
                { src: 'assets/dorothy-ui/load-3.jpg', r: 1.4045, alt: 'Weapon chest, selection feedback' },
                { src: 'assets/dorothy-ui/load-4.jpg', r: 1.4045, alt: 'Weapon chest, two-column layout' } ] },
            { fit: true, images: [
                { src: 'assets/dorothy-ui/load-5.jpg', r: 1.4045, alt: 'Weapon chest, module states' },
                { src: 'assets/dorothy-ui/load-6.jpg', r: 1.4045, alt: 'Final weapon chest' } ] },
            { title: 'Results screen', intro: 'The grade you get after each level, for both victory and defeat.', fit: true, images: [
                { src: 'assets/dorothy-ui/res-1.jpg', r: 1.4045, alt: 'Results screen wireframe' },
                { src: 'assets/dorothy-ui/res-2.jpg', r: 1.4045, alt: 'Results screen sketches' } ] },
            { fit: true, images: [
                { src: 'assets/dorothy-ui/res-3.jpg', r: 1.4045, alt: 'Results screen sketches for good and bad grades' },
                { src: 'assets/dorothy-ui/res-4.jpg', r: 1.4045, alt: 'Results screen colour mockup' } ] },
            { fit: true, images: [
                { src: 'assets/dorothy-ui/res-5.jpg', r: 1.4045, alt: 'Victory mockup' },
                { src: 'assets/dorothy-ui/res-6.jpg', r: 1.4045, alt: 'Defeat mockup' } ] },
            { title: 'Other screens', fit: true, images: [
                { src: 'assets/dorothy-ui/oth-1.jpg', r: 1.4045, alt: 'Level select' },
                { src: 'assets/dorothy-ui/oth-2.jpg', r: 1.4045, alt: 'Dialogue layout' } ] },
            { title: 'Gallery', intro: 'Every piece of the interface, one by one. Click any of them to see it bigger.',
              sub: 'HUD', tiles: true, tw: 150, th: 150, images: [
                { src: 'assets/dorothy-ui/pieces/hud-portrait-energy.png', caption: 'Portrait and energy bar' },
                { src: 'assets/dorothy-ui/pieces/hud-dirtiness-frame.png', caption: 'Dirtiness meter' },
                { src: 'assets/dorothy-ui/pieces/hud-minimap.png', caption: 'Minimap frame' },
                { src: 'assets/dorothy-ui/pieces/hud-minimap-timer.png', caption: 'Timer plate' },
                { src: 'assets/dorothy-ui/pieces/hud-clock.png', caption: 'Timer frame' },
                { src: 'assets/dorothy-ui/pieces/hud-item-frame.png', caption: 'Item frame' },
                { src: 'assets/dorothy-ui/pieces/hud-consumable.png', caption: 'Consumable slot' },
                { src: 'assets/dorothy-ui/pieces/hud-popup.png', caption: 'Pop-up frame' },
                { src: 'assets/dorothy-ui/pieces/hud-special-complete.png', caption: 'Special bar, full' },
                { src: 'assets/dorothy-ui/pieces/hud-special-fills.png', caption: 'Special bar fills', wide: true },
                { src: 'assets/dorothy-ui/pieces/hud-timer-glow.png', caption: 'Timer warning glow', wide: true } ] },
            { sub: 'Objectives & schedule', tiles: true, tw: 300, th: 130, images: [
                { src: 'assets/dorothy-ui/pieces/checkboxes.png', caption: 'Objective check boxes: done, failed and retry' },
                { src: 'assets/dorothy-ui/pieces/calendar.png', caption: 'Hub schedule, crossed off day by day' } ] },
            { sub: 'Dialogues', tiles: true, tw: 300, th: 130, images: [
                { src: 'assets/dorothy-ui/pieces/dialogue-box.png', caption: 'Dialogue box' },
                { src: 'assets/dorothy-ui/pieces/dialogue-nametag.png', caption: 'Name tag' } ] },
            { sub: 'New weapon pop-up', tiles: true, tw: 150, th: 140, images: [
                { src: 'assets/dorothy-ui/pieces/acquire-dusty.png', alt: 'New weapon pop-up: Dusty' },
                { src: 'assets/dorothy-ui/pieces/acquire-mopressor.png', alt: 'New weapon pop-up: The Moppressor' },
                { src: 'assets/dorothy-ui/pieces/acquire-dirtminator.png', alt: 'New weapon pop-up: The Dirtminator' },
                { src: 'assets/dorothy-ui/pieces/acquire-flasheewashee.png', alt: 'Weapon already owned: Washee & Flashee' } ] },
            { sub: 'Achievements & extras', tiles: true, tw: 150, th: 140, images: [
                { src: 'assets/dorothy/ui-ach-1.png', caption: 'Achievement icon' },
                { src: 'assets/dorothy/ui-ach-51.png', caption: 'Achievement icon' },
                { src: 'assets/dorothy-ui/pieces/wishlist.png', caption: 'Steam wishlist badge' } ] }
        ]
    },
    {
        // trabajo de Miscellaneous (parent): no sale en la estanteria, solo en el submenu de su ficha
        id: 'nexus-legends', parent: 'misc', kind: 'misc', year: '2024', title: 'Nexus Legends',
        banner: 'assets/misc/nexus-banner.jpg', logo: 'assets/misc/nexus-logo.png',
        tags: ['Internship', 'UI/UX & HUD', 'Educational quiz game'],
        // subLine: la unica linea que se ve en su banner del submenu de Miscellaneous
        subLine: '2024 · UI/UX & HUD · Educational quiz game based on League of Legends',
        summary: 'Complete interface, HUD and user experience of an educational quiz game based on League of Legends.',
        dialogue: "Nexus Legends: the whole interface and HUD I designed during my internship at Kumiho.",
        // ficha en modo galeria: tarjeta roja (card), el contexto (about) y las galerias (gallery), explicadas con los pies de foto
        card: [
            ['Project', 'Nexus Legends'],
            ['Work done', 'UI/UX Designer · HUD · 2D Artist'],
            ['Context', 'Internship at Kumiho Esports (Jun – Sep 2024)']
        ],
        aboutTitle: 'Project context',
        about: "Nexus Legends was a game idea that Kumiho Esports wanted to sell, pitched as an <b>educational quiz game based on League of Legends</b>: two players take turns on a board inspired by League's map, answering questions to attack the enemy towers and using action cards, mana and their champion's ability along the way.<br><br>The game was built first and pitched afterwards, so to have everything the project needed we took inspiration from League of Legends. That is why the whole look of the game follows League's style. My job was the <b>complete interface, HUD and user experience</b>: from the first sketches to the pieces implemented in the game.",
        // cada seccion es una lamina de presentacion (assets/nexus/board-*.jpg) montada a partir del material original
        gallery: [
            {
                title: 'Frames & Design', fit: true,   // bocetos y primeros conceptos: cuatro laminas, de dos en dos
                images: [
                    { src: 'assets/nexus/board-01a.jpg', r: 1.34, caption: 'Frame exploration based on <b>gold metal rings and blue/red crystals</b>.' },
                    { src: 'assets/nexus/board-01b.jpg', r: 1.34, caption: 'Target ring ideas with colors on.' }
                ]
            },
            {
                fit: true,
                images: [
                    { src: 'assets/nexus/board-01c.jpg', r: 1.34, caption: 'Development of the ability frame, tested with Ahri\'s Runeterra art. Each of the four champions has its own colour variation of the frame.' },
                    { src: 'assets/nexus/board-01d.jpg', r: 1.34, caption: 'The two uses I defined for the target: appearing on hover over an attackable tower, and marking every tower you can attack during your turn.' }
                ]
            },
            {
                // HUD iterations: las cuatro versiones del mismo HUD, de dos en dos y de menos a mas detallada
                // (orden: v2 anotada, v3 anotada, v1, v4)
                title: 'In-game HUD',
                intro: 'Four iterations of the <b>same in-game HUD</b>, from the roughest wireframe to the most finished version.',
                fit: true,
                images: [
                    { src: 'assets/nexus/board-02a.jpg', r: 1.404, alt: 'In-game HUD, iteration 1 of 4' },
                    { src: 'assets/nexus/board-02b.jpg', r: 1.404, alt: 'In-game HUD, iteration 2 of 4' }
                ]
            },
            {
                fit: true,
                images: [
                    { src: 'assets/nexus/board-02c.jpg', r: 1.404, alt: 'In-game HUD, iteration 3 of 4' },
                    { src: 'assets/nexus/board-02d.jpg', r: 1.404, alt: 'In-game HUD, iteration 4 of 4' }
                ]
            },
            {
                // Final HUD design: mockups del resultado final, de dos en dos
                title: 'Final HUD Design (Mockup)', fit: true,
                images: [
                    { src: 'assets/nexus/board-03a.jpg', r: 1.404, alt: 'Final HUD design mockup 1 of 4' },
                    { src: 'assets/nexus/board-03b.jpg', r: 1.404, alt: 'Final HUD design mockup 2 of 4' }
                ]
            },
            {
                fit: true,
                images: [
                    { src: 'assets/nexus/board-03c.jpg', r: 1.404, alt: 'Final HUD design mockup 3 of 4' },
                    { src: 'assets/nexus/board-03d.jpg', r: 1.404, alt: 'Main menu mockup' }
                ]
            },
            {
                // Gallery: piezas sueltas por apartado (sub = subtitulo del apartado; tw / th = ancho minimo y alto de cada cuadro)
                title: 'Gallery', intro: 'Every piece of the interface, one by one. Click any of them to see it bigger.',
                sub: 'HUD frames', tiles: true, tw: 130, th: 130,
                images: [
                    { src: 'assets/nexus/pieces/circulo-central-vs.png', caption: 'Score frame · Centre of the HUD' },
                    { src: 'assets/nexus/pieces/estandarte-campeon-azul.png', caption: 'Champion banner · Blue team' },
                    { src: 'assets/nexus/pieces/estandarte-campeon-rojo.png', caption: 'Champion banner · Red team' },
                    { src: 'assets/nexus/pieces/marco-monstruo-activo-v3.png', caption: 'Active monster frame' },
                    { src: 'assets/nexus/pieces/banner-nombre.png', caption: 'Player name plate' }
                ]
            },
            {
                sub: 'Action card examples', tiles: true, tw: 130, th: 130,
                images: [
                    { src: 'assets/nexus/pieces/carta-accion-pierde-mana.png', caption: 'Action card' },
                    { src: 'assets/nexus/pieces/carta-accion-pierde-turno-v3.png', caption: 'Action card' }
                ]
            },
            {
                sub: 'Banners', tiles: true, tw: 230, th: 110,
                images: [
                    { src: 'assets/nexus/pieces/banner-turno-azul.png', alt: 'Blue turn' },
                    { src: 'assets/nexus/pieces/banner-turno-rojo.png', alt: 'Red turn' },
                    { src: 'assets/nexus/pieces/banner-question-rush.png', alt: 'Question Rush · Fast round of questions' },
                    { src: 'assets/nexus/pieces/banner-carta-obtenida-loose-vision.png', alt: 'Card obtained · Loose Vision' },
                    { src: 'assets/nexus/pieces/banner-carta-obtenida-reduce-options.png', alt: 'Card obtained · Reduce Options' },
                    { src: 'assets/nexus/pieces/banner-resultados-question-rush.png', alt: 'Question Rush results panel' }
                ]
            },
            {
                sub: 'Buttons', tiles: true, tw: 230, th: 100,
                images: [
                    { src: 'assets/nexus/pieces/boton-seleccion-azul.png', caption: 'Selection' },
                    { src: 'assets/nexus/pieces/boton-seleccion-rojo.png', caption: 'Selection' },
                    { src: 'assets/nexus/pieces/boton-seleccion-apagado.png', caption: 'Selection' },
                    { src: 'assets/nexus/pieces/boton-pregunta-sin-seleccion.png', caption: 'Answer' },
                    { src: 'assets/nexus/pieces/boton-pregunta-correcta.png', caption: 'Answer' }
                ]
            },
            {
                sub: 'Icons & items', tiles: true,
                images: [
                    { src: 'assets/nexus/pieces/target-azul.png', alt: 'Target · Blue' },
                    { src: 'assets/nexus/pieces/target-rojo.png', alt: 'Target · Red' },
                    { src: 'assets/nexus/pieces/cristal-azul.png', alt: 'Crystal · Blue' },
                    { src: 'assets/nexus/pieces/cristal-rojo.png', alt: 'Crystal · Red' },
                    { src: 'assets/nexus/pieces/pocion-mana-v2.png', caption: 'Skill charge indicator' },
                    { src: 'assets/nexus/pieces/icono-campeon-sylas.png', caption: 'Champion portrait example' },
                    { src: 'assets/nexus/pieces/menu-icons.png', caption: 'Menu icons', wide: true }
                ]
            },
            {
                sub: 'Cursors', tiles: true,
                images: [
                    { src: 'assets/nexus/pieces/cursor-iterations.png', caption: 'Cursor iterations', wide: true },
                    { src: 'assets/nexus/pieces/cursor-flecha-final.png', caption: 'Final' },
                    { src: 'assets/nexus/pieces/cursor-circulo.png', caption: 'Hover info cursor' }
                ]
            }
        ]
    },
    {
        id: 'nine-tails', parent: 'misc', kind: 'misc', year: '2024', title: 'Nine Tails',
        banner: 'assets/nine-tails/banner.jpg',
        nameBadge: 'assets/logos/kumiho.png',   // logo de Kumiho junto al titulo en su banner del submenu
        tags: ['Internship', 'Game concept & documentation', 'Kumiho Esports'],
        subLine: '2024 · Game concept & documentation · Kumiho Esports',
        summary: 'Game concept, mechanics and documentation from scratch.',
        dialogue: "Nine Tails: a game I planned and documented from its very first concept.",
        // ficha en modo galeria, igual que Nexus Legends: laminas montadas a partir del documento de diseno (assets/nine-tails/board-*.jpg)
        card: [
            ['Project', 'Nine Tails'],
            ['Work done', 'Game Designer · Concept & documentation'],
            ['Context', 'Internship at Kumiho Esports (Jun – Sep 2024)']
        ],
        aboutTitle: 'Project context',
        about: "Nine Tails was a game concept I planned and documented at Kumiho Esports: a <b>2D platformer with 3D narrative animations</b> starring a Kumiho, the nine-tailed fox of Korean folklore, who guards the forest and nature.<br><br>The game mixes a time-travelling journey through the eras of Korean history with an environmental message: every villain is a real pollutant. My job was to define it from its very first concept: <b>core gameplay, story, bosses, levels and powers</b>, plus a study of the scope and the resources the whole project would need.",
        gallery: [
            { title: 'Game design document', fit: true, images: [
                { src: 'assets/nine-tails/board-01.jpg', r: 2.516, alt: 'Nine Tails: The concept' } ] },
            { fit: true, images: [
                { src: 'assets/nine-tails/board-02.jpg', r: 2.43, alt: 'Nine Tails: The story' } ] },
            { fit: true, images: [
                { src: 'assets/nine-tails/board-03.jpg', r: 1.79, alt: 'Nine Tails: Bosses and levels' } ] },
            { fit: true, images: [
                { src: 'assets/nine-tails/board-04.jpg', r: 2.018, alt: 'Nine Tails: Nine tails, nine powers' } ] },
            { title: 'Concept art', fit: true, images: [
                { src: 'assets/nine-tails/board-05.jpg', r: 1.017, alt: 'Nine Tails: Level concept' } ] }
        ]
    },
    {
        id: 'itch', year: '2025', title: 'My Itch.io',
        banner: 'assets/images/itch-banner.jpg',
        tags: ['The rest of my Jam Projects'],
        summary: 'Link to my itch.io profile, where all my little projects and jams are stored.',
        dialogue: "Looking for the small stuff? All my jam games live on my itch.io page.",
        external: 'https://c4lipo.itch.io'
    }
];

// Articulos: se ven en el bloque Writings y se leen en la propia pagina.
// - topic: la tematica en UNA palabra (es lo que se ve en la lista corta junto al titulo y el tiempo de lectura).
// - thumb (opcional): imagen cuadrada para la miniatura de la lista. Si no la pones, se usa un recorte de 'image'.
// - draft: true = borrador, no sale en la web.
// - content: el texto del articulo en HTML. Usa <h3> para subtitulos, <p> para parrafos,
//   <blockquote> para citas y <figure><img src="..."><figcaption>...</figcaption></figure> para imagenes.
const articles = [
    {
        title: '"Her Story" and the Power of Non-linear Narrative',
        image: 'assets/images/herstory-banner.jpg',
        tag: 'Game Analysis', topic: 'Narrative', readTime: '5 min read', date: '14 Nov 2024',
        summary: "An in-depth analysis of Sam Barlow's FMV masterpiece. Exploring non-linear storytelling, mechanic-narrative integration, and dynamic player engagement.",
        dialogue: "My deep dive into Her Story and non-linear narrative. Five minutes, I promise!",
        content: `
            <h3>A story told in pieces</h3>
            <p><em>Her Story</em> is a story told in pieces. The game is presented to the player as a police search engine, in which you have access to lots of short videos representing unorganised pieces of some interrogations of a woman about a murder. Depending on the search terms you introduce, some videos are shown to you. That's the key point: the story is given to you in pieces, and it's your job to put it all together and assemble the story in your head.</p>

            <h3>Dozens and dozens of videos without an apparent order</h3>
            <p>Sincerely, I started playing <em>Her Story</em> because I'm such a fan of narrative games and this was sold to me as one. What I did not expect was to find that the main gameplay was based around watching videos. Dozens and dozens of videos without an apparent order or sense.</p>
            <p>The truth is that I started to watch the videos as they appeared, without any particular order. Names, dates and places that I did not know, and that did not tell me anything about anything, were mentioned. That's when the search function came into play. I decided to pick up a sheet of paper and write down all the names that seemed more relevant to me when I heard them in the videos (pure <em>Do Not Feed the Monkeys</em> style): the ones which seemed more important to the story or were repeated many times.</p>
            <p>In my head, I thought it was logical that if a word was repeated a lot it would be key to the story... but what if it wasn't? I wrote down all the unresolved questions next to each of the names, making notes and writing words down so I didn't forget to search them later in the video searcher.</p>

            <blockquote>That was the most magical part of <em>Her Story</em> to me: when you are the one who makes up the story, so what you think about it is correct for you.</blockquote>

            <h3>Nonlinear storytelling based on ambiguity</h3>
            <p>That was the most magical part of <em>Her Story</em> to me, and what constitutes nonlinear storytelling based on ambiguity: nobody confirms or denies if you are on the right path to a conclusion, if what you are thinking is correct or not, or if you have misunderstood a video. Maybe a quote you thought meant nothing suddenly gains new meaning when you later watch a video that opens up a new possibility.</p>
            <p>Even after all the conclusions you may reach, nobody will tell you if they are correct or not. Maybe you have already watched all the videos and still haven't figured out the whole story and the resolution of the murder, and that's when this type of narrative comes to shine: when you are the one who makes up the story, so what you think about it is correct for you.</p>

            <figure><img src="assets/images/herstory-notes.jpg" alt="My handwritten notes while playing Her Story"><figcaption>My sheet of notes after finishing the game.</figcaption></figure>

            <h3>I felt like a true detective</h3>
            <p>Little by little, my sheet of paper filled up with notes until it ended up as seen in the photo above, and when I noticed I couldn't help but think about the experience I'd had during the two hours it took me to play it. It was something that had never happened to me before. I felt like a true detective, who considered the case closed when I could think of a story that, for me, made sense.</p>
            <p>Afterwards I searched the web for videos and articles about the game and its ending, and found out that the story doesn't even have an official resolution. That was when I catalogued <em>Her Story</em> as one of the best examples of immersion and nonlinear storytelling I have ever played.</p>`
    },
    {
        // soon: se ve en Writings con "Coming soon" y no se puede abrir. Al escribirlo: anadir date, readTime y content, y borrar "soon"
        soon: true,
        title: 'Gone Home: When the House Tells the Story',
        image: 'assets/images/gone-home-banner.jpg',
        tag: 'Game Analysis', topic: 'Narrative',
        summary: 'How Gone Home uses a house full of objects to tell its story.',
        dialogue: "This one's about Gone Home and the house that tells its story. Coming soon!"
    },
    {
        // ARTICULO DE EJEMPLO: escribe el content de verdad y borra "draft: true" para publicarlo
        draft: true,
        title: "Cleaning Meets Combat: Designing Dorothy's Job Core Loop",
        image: 'assets/dorothy/final-1.jpg',
        tag: 'Design Postmortem', topic: 'Design', readTime: '7 min read', date: 'Coming soon',
        summary: "How we merged a cleaning mechanic with twin-stick combat, what broke during playtests and how iteration shaped the final loop.",
        dialogue: "This one's a behind-the-scenes look at how I designed Dorothy's Job core loop. Coming soon!",
        content: `
            <p><strong>This article is an example placeholder.</strong> Replace this text in <code>data.js</code> with the real postmortem.</p>
            <h3>The starting point</h3>
            <p>What the core loop had to achieve, and the constraints we started from.</p>
            <h3>What broke in playtests</h3>
            <p>The problems players ran into and what the data told us.</p>
            <h3>How iteration shaped the final loop</h3>
            <p>The changes we made, why, and what we learned along the way.</p>`
    },
    {
        // ARTICULO DE EJEMPLO: escribe el content de verdad y borra "draft: true" para publicarlo
        draft: true,
        title: 'Producing a Student Game: From 20 to 40 People',
        image: 'assets/dorothy/final-3.jpg',
        tag: 'Production', topic: 'Production', readTime: '6 min read', date: 'Coming soon',
        summary: "What changes when a team doubles mid-project: communication pipelines, roadmaps, scope and the backup plans that saved our deadlines.",
        dialogue: "The producer side of Dorothy's Job: how we kept 40 people moving in the same direction. Coming soon!",
        content: `
            <p><strong>This article is an example placeholder.</strong> Replace this text in <code>data.js</code> with the real article.</p>
            <h3>Starting small</h3>
            <p>How the project was organised with the first 20 people.</p>
            <h3>Scaling up</h3>
            <p>What broke when the team grew, and the pipelines we built to fix it.</p>
            <h3>Shipping on Steam</h3>
            <p>Milestones, scope cuts and the pre-launch campaign.</p>`
    },
    {
        // ARTICULO DE EJEMPLO: escribe el content de verdad y borra "draft: true" para publicarlo
        draft: true,
        title: '48 Hours, One Die: Lessons from GMTK Jam',
        image: 'assets/images/diescend-banner.jpg',
        tag: 'Game Jam', topic: 'Jams', readTime: '4 min read', date: 'Coming soon',
        summary: "Designing Diescend in a weekend: picking a core mechanic fast, cutting features without mercy and what a top 1000 finish taught me.",
        dialogue: "Game jams are my favourite design gym. Here's what Diescend taught me. Coming soon!",
        content: `
            <p><strong>This article is an example placeholder.</strong> Replace this text in <code>data.js</code> with the real article.</p>
            <h3>Finding the hook</h3>
            <p>How the theme turned into the dice-betting mechanic.</p>
            <h3>Cutting scope</h3>
            <p>What we dropped to finish on time, and why.</p>
            <h3>What the ranking taught me</h3>
            <p>Feedback from players and what I would do differently.</p>`
    }
].filter(a => !a.draft);

// Ficha de personaje (el bloque CV). Edita aqui tus datos.
// Contenido sacado de tus CV (carpeta pdf/).
const profile = {
    name: 'Juan A. Calero',
    title: 'Game Designer & Producer',
    // etiqueta junto al titulo; dejala vacia ('') para ocultarla
    availability: '',
    // etiqueta de ubicacion, al lado de la anterior; tambien se oculta si esta vacia
    location: '',
    // lo que digo al pasar el raton por el CV
    dialogue: "So, you need someone to design your game... or to keep your team and your project on track? Well, that's exactly what I do!",
    // presentacion corta: es lo que se ve en el bloque CV sin ampliar
    pitch: "Hi! I'm a <b>game designer and producer</b>. I design, prototype and document core mechanics in Unreal Engine 5, Unity and Godot, and I coordinate teams to get games finished, from first concept to launch.<br>I also work as a <b>UI/UX designer and artist</b>, so I can take an idea from paper to the screen.",
    // los CV descargables (boton de la cabecera y CV ampliado)
    cvs: [
        { label: 'Game Designer CV', file: 'pdf/EN_CV_Juan_Antonio_Calero_Game_Designer.pdf' },
        { label: 'Game Producer CV', file: 'pdf/EN_CV_Juan_Antonio_Calero_Game_Producer.pdf' }
    ],
    // experiencia: de lo mas reciente a lo mas antiguo
    // - projectId: la linea del juego abre esa ficha de Projects  |  - url: la linea del juego abre esa web
    // - logo: imagen del estudio (en assets/logos)  |  - logoIcon: un icono en su lugar (p. ej. itch.io)
    experience: [
        {
            // primero producer (mi rol principal) y luego el apoyo en diseno
            role: 'Game Producer & Game Designer', company: 'Mochuelo Games', logo: 'assets/logos/mochuelo.png', place: 'Remote',
            project: 'Guard My Hive (unreleased) · Unity', projectId: 'guard-my-hive', dates: 'Sep 2025 – Present',
            points: [
                'Set up the development roadmap, aligning production milestones with launch strategy and market opportunities.',
                'Coordinate a cross-departmental team of 10 with an adaptable workflow from pre-production onwards.',
                'Run sprint planning, task tracking and team communication; write GDDs and pitch documentation.',
                'Keep feature scope in check to protect the viability of the project.',
                'Support the design of the core mechanics, game structure and systems, and help balance the game loop.'
            ]
        },
        {
            role: 'Associate Game Producer & Game / UI/UX Designer', company: 'Bola 13 Studios', logo: 'assets/logos/bola13.png', place: 'Madrid, on-site',
            project: "Dorothy's Job · Unreal Engine 5", projectId: 'dorothy', dates: 'Jan 2025 – Feb 2026',
            more: [ { text: 'See my production work', projectId: 'dorothy-production' } ],   // enlaces extra junto al del juego
            points: [
                'Designed and iterated the main game loop around the synergy between simultaneous combat and cleaning.',
                'Built a progression across 10 procedurally generated levels.',
                'Created four distinct weapons (melee and ranged), consumables and a reward system tied to rooms and the timer.',
                'Coordinated a core team of 20 developers that grew to 40 in critical phases, over a 10-month cycle.',
                'Ran cross-departmental meetings, resolved blockers, and managed documentation, backlog and sprints in Notion and ClickUp.',
                "Designed the game's interfaces and HUD with Procreate and Illustrator."
            ]
        },
        {
            role: 'Game Designer & UI Designer | 2D Artist', company: 'Kumiho Esports', logo: 'assets/logos/kumiho.png', place: 'Madrid, on-site',
            project: 'Nexus Legends & Nine Tails', projectId: 'misc', dates: 'Jun 2024 – Sep 2024',
            points: [
                'Planned and documented "Nine Tails" from its initial concept: core gameplay, mechanics and game loop, plus a scope and resources study.',
                'Designed, created and implemented the complete UI, HUD and user experience of the educational quiz game "Nexus Legends".'
            ]
        },
        {
            role: 'Freelance Game Designer', company: 'itch.io', logoIcon: 'fa-brands fa-itch-io', place: 'Remote',
            project: 'Game jams & personal projects', url: 'https://c4lipo.itch.io', dates: '2023 – Present',
            points: [
                'Took part in several game jams as a designer.',
                'Prototyped mechanics in Unreal Engine 5 and Unity, defined game loops and built branching narrative structures.',
                'Designed an educational game to prepare people for crisis-management situations.'
            ]
        }
    ],
    // herramientas agrupadas
    skills: [
        ['Engines', ['Unreal Engine 5', 'Unity', 'Godot', 'Twine']],
        ['Art & UI', ['Photoshop', 'Illustrator', 'Procreate']],
        ['Production', ['Notion', 'ClickUp', 'Asana', 'Miro', 'Trello', 'GitHub', 'Agile / Scrum']]
    ],
    facts: [
        { icon: 'fa-graduation-cap', text: "Master's in Game Design · UTAD, Madrid (2025)" },
        { icon: 'fa-graduation-cap', text: "Bachelor's in Video Game Design & Development · URJC, Madrid (2024)" },
        { icon: 'fa-language', text: 'Spanish (native) · English (C1, professional) · German (basic)' }
    ],
    awards: [
        { text: 'Finalist, Best University Game · BIG Conference 2025', note: "Dorothy's Job", projectId: 'dorothy' },
        { text: '2nd best game · Madrid in Game Hack Jam 2026', note: 'Ready, Steadicam!', projectId: 'steadicam' },
        { text: 'Top 1000 out of 10,600 entries · GMTK Game Jam 2026', note: 'Diescend', projectId: 'diescend' },
        { text: 'Honours (Matrícula de Honor) for my Final Degree Project', note: 'Crisis Sim Game', projectId: 'crisis-sim' }
    ]
};
