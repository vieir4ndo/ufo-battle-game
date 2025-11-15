 var pid, score = 0,
      themissile, theufo, ufo_hstep = 5, thetimer, pausedText, playBtn, pauseBtn, backBtn,
      alreadyLaunched = false, settings, gamePaused = false, ufoIntervalId, timerIntervalId;
       const menuUrl = '../index.html';
       const apiUrl = "http://localhost:3000/records";

    function UFOlaunch() {
      ufoIntervalId = setInterval(MoveUFO, 25);
    }
    function pauseGame() {
      if (gamePaused) return;
      clearInterval(ufoIntervalId);
      clearInterval(timerIntervalId);
      gamePaused = true;
      pausedText.style.display = 'block';
      pauseBtn.setAttribute("class", "disabled")
      playBtn.setAttribute("class", "");
    }

    function resumeGame() {
      if (!gamePaused) return;
      ufoIntervalId = setInterval(MoveUFO, 25);
      timerIntervalId = setInterval(UpdateTimer, 1000);
      gamePaused = false;
      pausedText.style.display = 'none';
      playBtn.setAttribute("class", "disabled")
      pauseBtn.setAttribute("class", "");
    }

    function UpdateTimer() {
      let time = Number(thetimer.innerHTML.replace("s", ""));
      let newTime = time-1;
      thetimer.innerHTML = (newTime) + "s";

       if (newTime < 0) {
          alert('Game Over! Your score: ' + score);
          storeResults();
          //reset game
          score = 0;
          thetimer.innerHTML = settings.gameTime + "s"
          document.getElementById('points').innerHTML = score;
          lives = settings.lives || 3;
          theufo.style.left = '-60px';
        }
    }

    async function storeResults() {
      const formData = new FormData();
        formData.append('punctuation', score);
        formData.append('ufos', settings.ufoCount);
        formData.append('disposedTime', settings.gameTime);

        let token = sessionStorage.getItem('authToken');

        if (!token) {
          
        }

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                body: formData,
                headers: {
 'Authorization': token
                }
            });

            if (response.status === 201) {
                //tatus.innerText = 'Recórd creado con éxito! Redirigiendo al menu...';
                setTimeout(() => {
                    window.location.href = menuUrl;
                }, 2000);
            } else if (response.status === 400) {
                //status.innerText = 'Error: Faltan datos en la solicitud.';
            } else if (response.status === 409) {
                //status.innerText = 'Error: El nombre de usuario ya existe.';
            } else if (response.status === 500) {
                //status.innerText = 'Error del servidor. Inténtelo de nuevo más tarde.';
            } else {
                //status.innerText = `Error inesperado: ${response.status}`;
            }

        } catch (error) {
            console.error('Registration failed:', error);
            //status.innerText = 'Error de conexión. No se pudo completar el registro.';
        } finally {
            //registerBtn.disabled = false;
        }
    }

    function MoveUFO() {
      var Rlimit = window.innerWidth;
      //Program here UFO movement
      var hpos_ufo = parseInt(theufo.style.left),
        width_ufo = parseInt(theufo.style.width);

      step = (direction == 1) ? 5 : -5;

      if (hpos_ufo > Rlimit - width_ufo) {
        direction = -1;
      }
      if (hpos_ufo <= 0) {
        direction = 1;
      }

      theufo.style.left = (hpos_ufo + step) + 'px';
    }

    function pullTrigger() {
      if (alreadyLaunched)
        return; // missile already launched
      pid = setInterval(launch, 10);
      alreadyLaunched = true;
    }

    function checkforaHit() {
      var hpos_ufo = parseInt(theufo.style.left),
        vpos_ufo = parseInt(theufo.style.bottom),
        width_ufo = parseInt(theufo.style.width),
        vpos_m = parseInt(themissile.style.bottom),
        hpos_m = parseInt(themissile.style.left),
        width_m = parseInt(themissile.style.width),
        height_m = parseInt(themissile.style.height),
        hit = false;
      // detect here if missile hits ufo

      if ((hpos_m + width_m >= hpos_ufo) &&
        (hpos_m <= hpos_ufo + width_ufo) &&
        (vpos_m + height_m >= vpos_ufo)) {
        hit = true;
      }

      return hit;
    }

    function launch() {
      if (gamePaused) return;
      var uLimit = window.innerHeight,
        vpos_m,
        vstep = 5;
      if (checkforaHit()) {
        //stop the missile
        //update punctuation in the panel
        //Show the image for the hit
        theufo.src = '../imgs/explosion.gif';
        setTimeout(function () {
          theufo.src = '../imgs/ufo.png';
          theufo.style.left = '-60px';
          let new_height = Math.floor(Math.random() * 200) + 400;
          if (new_height > window.innerHeight - 60) {
            new_height = window.innerHeight - 60;
          }
          theufo.style.bottom = new_height + 'px';
        }, 500);

        clearInterval(pid);
        score += 10;
        document.getElementById('points').innerHTML = score;
        themissile.style.bottom = '10px';
        alreadyLaunched = false;
        return;
      }
      //if vpos_m is higher than upperlimit
      //stop the missile
      // else
      // do the missile to move vstep pixels up  
      vpos_m = parseInt(themissile.style.bottom);
      let height_m = parseInt(themissile.style.height);
      if (vpos_m + height_m >= uLimit) {
        clearInterval(pid);
        themissile.style.bottom = '10px';
        alreadyLaunched = false;
        score -= 10;
        score = (score > 0) ? score : 0;
        document.getElementById('points').innerHTML = score;
        return;
      }

      let newBottom = vpos_m + vstep;
      if (newBottom > uLimit) {
        newBottom = 10;
      }
      themissile.style.bottom = newBottom + 'px';
    }

    function moveMissileRight() {
      var rLimit = window.innerWidth,
        hpos_m, misWidth, hstep = 5;
      hpos_m = parseInt(themissile.style.left);
      misWidth = parseInt(themissile.style.width);
      let newLeft = hpos_m + hstep;
      if (newLeft + misWidth > rLimit)
        newLeft = rLimit - misWidth;
      themissile.style.left = newLeft + 'px';
    }

    function moveMissileLeft() {
      var hstep = 5, hpos_m, misWidth;
      hpos_m = parseInt(themissile.style.left);
      misWidth = parseInt(themissile.style.width);
      let newLeft = hpos_m - hstep;
      if (newLeft < 0)
        newLeft = 0;
      themissile.style.left = newLeft + 'px';
    }

    function keyboardController(theEvent) {
      console.log('Key pressed: ' + theEvent.key);
      let interval = 15;
      let code = theEvent.key;
      switch (code) {
        case 'ArrowRight': moveMissileRight();
          break;
        case 'ArrowLeft': moveMissileLeft();
          break;
        case ' ': pullTrigger();
          break;
      }
    }

    window.onload = function () {

      localStorage.getItem('ufo_settings');
      settings = JSON.parse(localStorage.getItem('ufo_settings')) || {};
      settings.ufoCount;

      direction = 1; // 1:right, -1:left
      themissile = document.getElementById('missile');
      theufo = document.getElementById('ufo');
      thetimer = this.document.getElementById("timer");
      backBtn = document.getElementById('backBtn');
      playBtn = document.getElementById('play-button');
      pauseBtn = document.getElementById('pause-button');
      pausedText = document.getElementById('paused-text');
      
      thetimer.innerHTML = Number(settings.gameTime) + "s";
      // prepare keyboardController to be executed when a key is hited on the document
      document.addEventListener('keydown', keyboardController, false);
      timerIntervalId = setInterval(UpdateTimer, 1000)
      backBtn.addEventListener('click', () => {
        window.location.href = menuUrl;
    });
      playBtn.addEventListener('click', resumeGame);
      pauseBtn.addEventListener('click', pauseGame);
      UFOlaunch();
    }
