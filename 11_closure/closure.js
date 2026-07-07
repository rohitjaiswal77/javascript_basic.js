< !DOCTYPE html >
    <html lang="en">
        <head>
            <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Closure aur chai</title>
                </head>
                <body style="background-color: #313131;">
                    <button id="orange">Orange</button>
                    <button id="green">Green</button>
                </body>

                <script>
    // function init() {
    //     let name = "Mozilla";
    //     function displayName() {
    //         console.log(name);
    //     }
    //     displayName();
    // }
    // init();

    //++++++++++++++++++++++++++=+++++++++++++++++++++++++++++++

    //below code tell about parents and son function ,father ka code bete mai chalega but bete ka baap mai nhi and bete bete brother mai dono ka nhi chalega

    // function outer(){
    //     let username = "hitesh"
    //     console.log("OUTER", secret);
    //     function inner(){
    //         let secret = "my123"
    //         console.log("inner", username);
    //     }
    //     function innerTwo(){
    //         console.log("innerTwo", username);
    //         console.log(secret);
    //     }
    //     inner()
    //     innerTwo()

    // }
    // outer()
    // console.log("TOO OUTER", username);


    // function makeFunc() {
    //     const name = "Mozilla";
    //     function displayName() {
    //         console.log(name);
    //     }
    //     return displayName;
    // }

    // const myFunc = makeFunc();
    // myFunc();

    </script>
                <script>

    //++++++++++++++++++++++closure example+++++++++++++++++++++++++++++++

    /* What is Closure?

A closure means:

An inner function remembers the variables of its outer function even after the outer function has finished executing.*/
    //below code is working but not effecient so we below code used for closure example , if write code for mulpilt code then code is lenthy so avoid by using closer
        // document.getElementById("orange").onclick = function(){
                        //     document.body.style.backgroundColor = `orange`
                        // }
                        // document.getElementById("green").onclick = function(){
                        //     document.body.style.backgroundColor = `green`
                        // }

                        //+++++++++++++++++++ABOVE CODE IS WORKING BUT NOT EFFICENT SO WE BELOW CODE USED FOR CLOSURE EXAMPLE+++++++++++++++++++++++++++++++
                        //below code is closure example becuse we avoid multiple and specific code for Avoiding multiple and specific code for each button we use closure concept
                        function clickHandler(color) {
                            // document.body.style.backgroundColor = `${color}`

                            return function () {
                                document.body.style.backgroundColor = `${color}`
                            }
                        }

        document.getElementById('orange').onclick = clickHandler("orange")
                    document.getElementById('green').onclick = clickHandler("green")

                </script>
            </html>