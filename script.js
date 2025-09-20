const printBtn = document.getElementById('printBtn');
    printBtn.addEventListener('click', ()=> window.print());

    (function(){
      const html = document.documentElement;
      function adjust(){
        const w = window.innerWidth;
        if(w < 380) html.style.fontSize = '14px';
        else if(w < 640) html.style.fontSize = '15px';
        else html.style.fontSize = '';
      }
      adjust();
      window.addEventListener('resize', adjust);
    })();