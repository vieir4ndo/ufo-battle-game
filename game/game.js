 var pid, score = 0,
      themissile, ufos = [], ufo_hstep = 5, thetimer, pausedText, playBtn, pauseBtn, backBtn,
      alreadyLaunched = false, settings, gamePaused = false, ufoIntervalId, timerIntervalId, keysPressed = {};
       const menuUrl = AppConfig.MENU_URL;
       const gameOverUrl = '../game-over/index.html';

    function UFOlaunch() {
      ufoIntervalId = setInterval(moveUFOs, 25);
    }
    function pauseGame() {
      if (gamePaused) return;
      clearInterval(ufoIntervalId);
      clearInterval(timerIntervalId);
      gamePaused = true;
      pausedText.style.display = 'block';
      pauseBtn.setAttribute("class", "disabled");
      playBtn.setAttribute("class", "");
    }

    function resumeGame() {
      if (!gamePaused) return;
      ufoIntervalId = setInterval(moveUFOs, 25);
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

       if (newTime <= 0) {
          gameOver();
        }
    }

    function gameOver(victory = false) {
        clearInterval(ufoIntervalId);
        clearInterval(timerIntervalId);
        gamePaused = true;
        const result = { score: score, ufoCount: settings.ufoCount, gameTime: settings.gameTime, victory: victory };
        localStorage.setItem('lastGameResult', JSON.stringify(result));
        window.location.href = gameOverUrl;
    }

    function moveUFOs() {
      var Rlimit = window.innerWidth;
      ufos.forEach(ufo => {
        var hpos_ufo = parseInt(ufo.element.style.left);
        var width_ufo = parseInt(ufo.element.style.width);
        let step = (ufo.direction == 1) ? ufo_hstep : -ufo_hstep;

        if (hpos_ufo + width_ufo >= Rlimit) {
          ufo.direction = -1;
          step = -ufo_hstep;
        }
        if (hpos_ufo <= 0) {
          ufo.direction = 1;
          step = ufo_hstep;
        }
        ufo.element.style.left = (hpos_ufo + step) + 'px';
      });
    }

    function pullTrigger() {
      if (alreadyLaunched)
        return; // missile already launched
      pid = setInterval(launch, 15);
      alreadyLaunched = true;
    }

    function checkforaHit() {
      var vpos_m = parseInt(themissile.style.bottom),
        hpos_m = parseInt(themissile.style.left),
        width_m = parseInt(themissile.style.width),
        height_m = parseInt(themissile.style.height);

      for (const ufo of ufos) {
        if (ufo.hit) continue;
        var hpos_ufo = parseInt(ufo.element.style.left);
        var vpos_ufo = parseInt(ufo.element.style.bottom);
        var width_ufo = parseInt(ufo.element.style.width);

        if ((hpos_m + width_m >= hpos_ufo) &&
          (hpos_m <= hpos_ufo + width_ufo) &&
          (vpos_m + height_m >= vpos_ufo)) {
          return ufo;
        }
      }
      return null;
    }

    function launch() {
      if (gamePaused) return;
      var uLimit = window.innerHeight,
        vpos_m,
        vstep = 15;
      let hitUfo = checkforaHit();
      if (hitUfo) {
        hitUfo.element.src = '../imgs/explosion.gif';
        hitUfo.hit = true;
        setTimeout(function () {
          hitUfo.element.style.display = 'none';
        }, 500);

        clearInterval(pid);
        score += 10;
        document.getElementById('points').innerHTML = score;
        themissile.style.bottom = '10px';
        alreadyLaunched = false;

        const allUfosDestroyed = ufos.every(u => u.hit);
        if (allUfosDestroyed) {
            gameOver(true);
        }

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
      if (alreadyLaunched) return;
      var rLimit = window.innerWidth,
        hpos_m, misWidth, hstep = 10;
      hpos_m = parseInt(themissile.style.left);
      misWidth = parseInt(themissile.style.width);
      let newLeft = hpos_m + hstep;
      if (newLeft + misWidth > rLimit)
        newLeft = rLimit - misWidth;
      themissile.style.left = newLeft + 'px';
    }

    function moveMissileLeft() {
      if (alreadyLaunched) return;
      var hstep = 10, hpos_m, misWidth;
      hpos_m = parseInt(themissile.style.left);
      misWidth = parseInt(themissile.style.width);
      let newLeft = hpos_m - hstep;
      if (newLeft < 0)
        newLeft = 0;
      themissile.style.left = newLeft + 'px';
    }

    function keyboardController(theEvent) {
      keysPressed[theEvent.key] = theEvent.type === 'keydown';
      if (theEvent.key === ' ' && theEvent.type === 'keydown') {
        pullTrigger();
      }
    }

    function handlePlayerActions() {
      if (gamePaused) return;
      if (keysPressed['ArrowRight']) {
        moveMissileRight();
      }
      if (keysPressed['ArrowLeft']) {
        moveMissileLeft();
      }
    }

    function checkLoginStatus() {
      const token = sessionStorage.getItem('authToken');
      const loginStatusEl = document.getElementById('login-status');
      if (token) {
        loginStatusEl.textContent = 'Logged In';
      } else {
        loginStatusEl.textContent = 'Anonymous User';
      }
    }

    window.onload = function () {

      settings = JSON.parse(localStorage.getItem('ufo_settings')) || {};
      const ufoCount = settings.ufoCount || AppConfig.DEFAULT_UFOS;

      const gameContainer = document.body;
      for (let i = 0; i < ufoCount; i++) {
          const ufoElement = document.createElement('img');
          ufoElement.src = '../imgs/ufo.png';
          ufoElement.className = 'ufo';
          ufoElement.style.position = 'absolute';
          ufoElement.style.width = '60px';
          ufoElement.style.left = Math.random() * (window.innerWidth - 60) + 'px';
          ufoElement.style.bottom = 100 + Math.random() * (window.innerHeight - 100 - 60) + 'px';
          gameContainer.appendChild(ufoElement);
          ufos.push({
              element: ufoElement,
              direction: Math.random() < 0.5 ? 1 : -1,
              hit: false
          });
      }

      themissile = document.getElementById('missile');
      thetimer = this.document.getElementById("timer");
      backBtn = document.getElementById('backBtn');
      playBtn = document.getElementById('play-button');
      pauseBtn = document.getElementById('pause-button');
      pausedText = document.getElementById('paused-text');
      
      thetimer.innerHTML = (settings.gameTime != undefined) ? Number(settings.gameTime) + "s" : "" + AppConfig.DEFAULT_GAME_TIME + "s";
      // prepare keyboardController to be executed when a key is hited on the document
      document.addEventListener('keydown', keyboardController);
      document.addEventListener('keyup', keyboardController);
      timerIntervalId = setInterval(UpdateTimer, 1000)
      backBtn.addEventListener('click', () => {
        window.location.href = menuUrl;
    });
      playBtn.addEventListener('click', resumeGame);
      pauseBtn.addEventListener('click', pauseGame);
      
      checkLoginStatus();
      setInterval(handlePlayerActions, 15);
      UFOlaunch();
    }
