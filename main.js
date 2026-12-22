        let seconds = 0;
        let timerInterval = null;

        function startTimer() {
            if (timerInterval === null) {
                timerInterval = setInterval(function () {
                    seconds++;

                    let minutes = Math.floor(seconds / 60);
                    let sec = seconds % 60;

                    document.getElementById("timer").innerHTML =
                        String(minutes).padStart(2, "0") + ":" +
                        String(sec).padStart(2, "0");
                }, 1000);
            }
        }

        function stopTimer() {
            clearInterval(timerInterval);
            timerInterval = null;
        }

        function resetTimer() {
            stopTimer();
            seconds = 0;
            document.getElementById("timer").innerHTML = "00:00";
        }

        let messageTimeout;

        function sendMessage() {
            clearTimeout(messageTimeout);

            document.getElementById("message").innerHTML =
                "Сообщение отправлено";

            messageTimeout = setTimeout(function () {
                document.getElementById("message").innerHTML = "";
            }, 3000);
        }

        function calculateDays() {
            let date = new Date(document.getElementById("holidayDate").value);
            let today = new Date();

            if (isNaN(date.getTime())) {
                document.getElementById("days").innerHTML = "Введите дату";
                return;
            }

            today.setHours(0, 0, 0, 0);
            date.setHours(0, 0, 0, 0);

            let difference = date - today;
            let days = Math.ceil(difference / (1000 * 60 * 60 * 24));

            if (days < 0) {
                document.getElementById("days").innerHTML =
                    "Эта дата уже прошла";
            } else {
                document.getElementById("days").innerHTML =
                    "Осталось дней: " + days;
            }
        }

        function updateClock() {
            let now = new Date();

            let hours = String(now.getHours()).padStart(2, "0");
            let minutes = String(now.getMinutes()).padStart(2, "0");

            let separator = now.getSeconds() % 2 === 0 ? ":" : " ";

            document.getElementById("clock").innerHTML =
                hours + separator + minutes;
        }

        setInterval(updateClock, 1000);
        updateClock();

        let reactionTimeout;
        let startTime;
        let gameStarted = false;

        function reaction() {
            let button = document.getElementById("reactionButton");
            let result = document.getElementById("result");

            clearTimeout(reactionTimeout);

            if (gameStarted) {
                return;
            }

            gameStarted = false;
            button.style.backgroundColor = "red";
            button.innerHTML = "Жди зелёного цвета";
            result.innerHTML = "";

            reactionTimeout = setTimeout(function () {
                button.style.backgroundColor = "green";
                button.innerHTML = "ЖМИ!";
                startTime = Date.now();
                gameStarted = true;
            }, Math.random() * 4000 + 1000);
        }

        function reaction() {
            let button = document.getElementById("reactionButton");
            let result = document.getElementById("result");

            if (gameStarted) {
                let reactionTime = Date.now() - startTime;

                result.innerHTML = "Твоя реакция: " + reactionTime + " мс";

                button.style.backgroundColor = "";
                button.innerHTML = "Начать игру";
                gameStarted = false;
                return;
            }

            if (button.innerHTML === "Жди зелёного цвета") {
                clearTimeout(reactionTimeout);
                result.innerHTML = "Слишком рано!";
                button.style.backgroundColor = "";
                button.innerHTML = "Начать игру";
                return;
            }

            button.style.backgroundColor = "red";
            button.innerHTML = "Жди зелёного цвета";
            result.innerHTML = "";

            reactionTimeout = setTimeout(function () {
                button.style.backgroundColor = "green";
                button.innerHTML = "ЖМИ!";
                startTime = Date.now();
                gameStarted = true;
            }, Math.random() * 4000 + 1000);
        }