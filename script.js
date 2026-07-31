document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
       ===================================================== */

    const triggerOverlay =
        document.getElementById("triggerOverlay");

    const startButton =
        document.getElementById("startButton");

    const loadingBar =
        document.getElementById("loadingBar");

    const statusText =
        document.getElementById("statusText");

    const ambientLight =
        document.getElementById("ambientLight");

    const lotusWrapper =
        document.getElementById("lotusWrapper");

    const lotusHead =
        document.getElementById("lotusHead");

    const calyx =
        document.getElementById("calyx");

    const stem =
        document.getElementById("stem");

    const leafLeft =
        document.getElementById("leafLeft");

    const leafRight =
        document.getElementById("leafRight");

    const endText =
        document.getElementById("endText");

    const fallingPetalsEl =
        document.getElementById("fallingPetals");


    /* =====================================================
       LOTUS PETAL LAYERS
       ===================================================== */

    /*
       Each layer represents one group of lotus petals.

       count  = number of petals
       w      = width
       h      = height
       curl   = petal angle
       tz     = 3D depth
    */

    const PETAL_LAYERS = [

        {
            count: 5,
            w: 34,
            h: 65,
            curl: 72,
            delay: 0,
            tz: 5,
            cls: "petal-bud"
        },

        {
            count: 6,
            w: 46,
            h: 82,
            curl: 58,
            delay: 0.25,
            tz: 12,
            cls: "petal-core"
        },

        {
            count: 7,
            w: 58,
            h: 98,
            curl: 45,
            delay: 0.5,
            tz: 20,
            cls: "petal-inner"
        },

        {
            count: 8,
            w: 70,
            h: 115,
            curl: 30,
            delay: 0.8,
            tz: 30,
            cls: "petal-mid-inner"
        },

        {
            count: 9,
            w: 82,
            h: 128,
            curl: 14,
            delay: 1.1,
            tz: 42,
            cls: "petal-mid"
        },

        {
            count: 10,
            w: 96,
            h: 140,
            curl: -3,
            delay: 1.4,
            tz: 55,
            cls: "petal-outer"
        },

        {
            count: 11,
            w: 108,
            h: 150,
            curl: -15,
            delay: 1.7,
            tz: 68,
            cls: "petal-blush"
        }

    ];


    /* =====================================================
       SEPALS
       ===================================================== */

    const SEPALS_COUNT = 5;


    /* =====================================================
       FALLING PETAL COLORS
       ===================================================== */

    const FALLING_PETAL_COLORS = [

        ["#ff86b8", "#8d1644"],

        ["#ff6fa9", "#721334"],

        ["#ff9ac5", "#921844"],

        ["#ffc0da", "#a51e50"]

    ];


    let fallingPetalInterval = null;


    /* =====================================================
       LOADING SCREEN
       ===================================================== */

    function startCardLoader() {

        const duration = 2600;

        const steps = [

            {
                threshold: 20,
                text: "Loading Bloom.css..."
            },

            {
                threshold: 45,
                text: "Growing the stem..."
            },

            {
                threshold: 65,
                text: "Creating lotus petals..."
            },

            {
                threshold: 85,
                text: "Adding soft light..."
            },

            {
                threshold: 95,
                text: "Preparing the bloom..."
            },

            {
                threshold: 100,
                text: "Ready to bloom!"
            }

        ];


        let startTimestamp = null;


        function animateLoader(timestamp) {

            if (!startTimestamp) {
                startTimestamp = timestamp;
            }


            const progress =
                Math.min(
                    (timestamp - startTimestamp) /
                    duration,
                    1
                );


            const percent =
                Math.floor(progress * 100);


            loadingBar.style.width =
                `${percent}%`;


            const activeStep =
                steps.find(
                    step =>
                        percent <= step.threshold
                ) ||
                steps[steps.length - 1];


            statusText.textContent =
                activeStep.text;


            if (progress < 1) {

                requestAnimationFrame(
                    animateLoader
                );

            } else {

                startButton.disabled = false;

            }

        }


        requestAnimationFrame(
            animateLoader
        );

    }


    /* =====================================================
       CREATE SEPALS
       ===================================================== */

    function createSepals() {

        const angleStep =
            360 / SEPALS_COUNT;


        for (
            let i = 0;
            i < SEPALS_COUNT;
            i++
        ) {

            const sepal =
                document.createElement("div");


            sepal.className =
                "sepal";


            const angle =
                i * angleStep +
                (Math.random() - 0.5) * 6;


            const delay =
                0.2 +
                i * 0.07;


            const curl =
                20 +
                Math.random() * 10;


            sepal.style.setProperty(
                "--sepal-angle",
                `${angle}deg`
            );


            sepal.style.setProperty(
                "--sepal-curl",
                `${curl}deg`
            );


            sepal.style.setProperty(
                "--sepal-delay",
                `${delay}s`
            );


            calyx.appendChild(
                sepal
            );

        }

    }


    /* =====================================================
       CREATE LOTUS PETALS
       ===================================================== */

    function createPetals() {

        PETAL_LAYERS.forEach(
            (layer, layerIndex) => {

                const angleStep =
                    360 / layer.count;


                /*
                   Rotate every layer slightly so
                   the petals don't perfectly overlap.
                */

                const layerOffset =
                    layerIndex * 18 +
                    (Math.random() - 0.5) * 8;


                for (
                    let i = 0;
                    i < layer.count;
                    i++
                ) {

                    const petal =
                        document.createElement("div");


                    petal.className =
                        `petal ${layer.cls}`;


                    /* Angle */

                    const angle =
                        layerOffset +
                        i * angleStep +
                        (Math.random() - 0.5) * 4;


                    /* Delay */

                    const delay =
                        layer.delay +
                        i * 0.045;


                    /* Small natural variation */

                    const curlJitter =
                        (Math.random() - 0.5) * 8;


                    const scaleJitter =
                        0.94 +
                        Math.random() * 0.12;


                    const bloomDuration =
                        1.9 +
                        Math.random() * 0.5;


                    /* Size */

                    petal.style.width =
                        `${layer.w}px`;


                    petal.style.height =
                        `${layer.h}px`;


                    /* 3D properties */

                    petal.style.setProperty(
                        "--angle",
                        `${angle}deg`
                    );


                    petal.style.setProperty(
                        "--curl",
                        `${layer.curl + curlJitter}deg`
                    );


                    petal.style.setProperty(
                        "--scale",
                        scaleJitter
                    );


                    petal.style.setProperty(
                        "--delay",
                        `${delay}s`
                    );


                    petal.style.setProperty(
                        "--tz",
                        `${layer.tz}px`
                    );


                    petal.style.setProperty(
                        "--bloom-dur",
                        `${bloomDuration}s`
                    );


                    lotusHead.appendChild(
                        petal
                    );

                }

            }
        );

    }


    /* =====================================================
       GROW STEM
       ===================================================== */

    function growStem() {

        return new Promise(resolve => {

            stem.classList.add(
                "grow"
            );


            /* Left leaf */

            setTimeout(() => {

                leafLeft.classList.add(
                    "visible"
                );

            }, 700);


            /* Right leaf */

            setTimeout(() => {

                leafRight.classList.add(
                    "visible"
                );

            }, 1050);


            /*
               Stem animation takes around
               2.2 seconds.
            */

            setTimeout(
                resolve,
                2200
            );

        });

    }


    /* =====================================================
       BLOOM LOTUS
       ===================================================== */

    function bloom() {

        /* Green base */

        calyx.classList.add(
            "visible"
        );


        /* Pink ambient glow */

        ambientLight.classList.add(
            "visible"
        );


        /* Bloom ALL petals */

        lotusHead.classList.add(
            "blooming"
        );

    }


    /* =====================================================
       FALLING PETALS
       ===================================================== */

    function spawnFallingPetal() {

        /*
           Prevent too many petals
           from existing at once.
        */

        if (
            fallingPetalsEl.childElementCount >
            12
        ) {
            return;
        }


        const petal =
            document.createElement("div");


        petal.className =
            "falling-petal";


        /* Size */

        const width =
            9 +
            Math.random() * 13;


        const height =
            width *
            (1.25 +
                Math.random() * 0.18);


        /* Starting position */

        const x =
            12 +
            Math.random() * 76;


        const y =
            2 +
            Math.random() * 8;


        /* Animation */

        const duration =
            5.5 +
            Math.random() * 3.5;


        const delay =
            Math.random() * 0.5;


        /* Colors */

        const colors =
            FALLING_PETAL_COLORS[
                Math.floor(
                    Math.random() *
                    FALLING_PETAL_COLORS.length
                )
            ];


        /* Random movement */

        const sign = () =>
            Math.random() > 0.5
                ? 1
                : -1;


        const s1 =
            sign() *
            (15 + Math.random() * 25);


        const s2 =
            sign() *
            (10 + Math.random() * 25);


        const s3 =
            sign() *
            (20 + Math.random() * 35);


        const s4 =
            sign() *
            (10 + Math.random() * 20);


        /* Apply styles */

        petal.style.left =
            `${x}vw`;


        petal.style.top =
            `${y}vh`;


        petal.style.setProperty(
            "--fp-w",
            `${width}px`
        );


        petal.style.setProperty(
            "--fp-h",
            `${height}px`
        );


        petal.style.setProperty(
            "--fp-c1",
            colors[0]
        );


        petal.style.setProperty(
            "--fp-c2",
            colors[1]
        );


        petal.style.setProperty(
            "--f-dur",
            `${duration}s`
        );


        petal.style.setProperty(
            "--f-delay",
            `${delay}s`
        );


        petal.style.setProperty(
            "--s1",
            `${s1}px`
        );


        petal.style.setProperty(
            "--s2",
            `${s2}px`
        );


        petal.style.setProperty(
            "--s3",
            `${s3}px`
        );


        petal.style.setProperty(
            "--s4",
            `${s4}px`
        );


        fallingPetalsEl.appendChild(
            petal
        );


        /* Remove after animation */

        setTimeout(() => {

            if (
                petal.parentNode
            ) {

                petal.remove();

            }

        }, (duration + delay) * 1000 + 500);

    }


    /* =====================================================
       START FALLING PETALS
       ===================================================== */

    function startFallingPetals() {

        /* Initial petals */

        for (
            let i = 0;
            i < 4;
            i++
        ) {

            setTimeout(
                () => spawnFallingPetal(),
                i * 280
            );

        }


        /* Continue falling */

        fallingPetalInterval =
            setInterval(
                () => {

                    spawnFallingPetal();

                },
                1900
            );

    }


    /* =====================================================
       ANIMATION SEQUENCE
       ===================================================== */

    async function startAnimationSequence() {

        /*
           STEP 1
           Grow stem
        */

        await growStem();


        /*
           Tiny pause
        */

        await delay(150);


        /*
           STEP 2
           Bloom lotus
        */

        bloom();


        /*
           STEP 3
           Start slow rotation
        */

        setTimeout(() => {

            lotusWrapper.classList.add(
                "rotating"
            );

        }, 3000);


        /*
           STEP 4
           Falling petals
        */

        setTimeout(() => {

            startFallingPetals();

        }, 3600);


        /*
           STEP 5
           Final message
        */

        setTimeout(() => {

            endText.classList.add(
                "visible"
            );

        }, 5000);

    }


    /* =====================================================
       DELAY HELPER
       ===================================================== */

    function delay(ms) {

        return new Promise(
            resolve =>
                setTimeout(
                    resolve,
                    ms
                )
        );

    }


    /* =====================================================
       START BUTTON
       ===================================================== */

    startButton.addEventListener(
        "click",
        () => {

            /*
               Hide start card
            */

            triggerOverlay.classList.add(
                "fade-out"
            );


            /*
               Start flower animation
               after overlay disappears.
            */

            setTimeout(() => {

                startAnimationSequence();

            }, 850);

        }
    );


    /* =====================================================
       INITIALIZE
       ===================================================== */

    createSepals();

    createPetals();


    /*
       Start loading screen
       slightly after page loads.
    */

    setTimeout(() => {

        startCardLoader();

    }, 400);


});