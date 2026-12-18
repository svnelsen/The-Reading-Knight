"use strict";

const FallingComponents = (() => {
  function shuffleBag(values, random = Math.random) {
    let remaining = [];
    let last;
    return {
      draw() {
        if (!remaining.length) {
          remaining = [...new Set(values)];
          for (let i = remaining.length - 1; i > 0; i--) {
            const j = Math.floor(random() * (i + 1));
            [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
          }
          if (remaining.length > 1 && remaining.at(-1) === last) {
            [remaining[0], remaining[remaining.length - 1]] = [remaining.at(-1), remaining[0]];
          }
        }
        last = remaining.pop();
        return last;
      }
    };
  }

  function wordStream(targets, distractors, distractorPercent) {
    const queue = [...targets];
    const bag = shuffleBag(distractors);
    let credit = 0;
    return {
      take(active) {
        const nextCredit = credit + distractorPercent;
        if (nextCredit >= 100 && distractors.length) {
          for (let i = 0; i < distractors.length; i++) {
            const candidate = bag.draw();
            if (active.some(item => item.word === candidate)) continue;
            credit = nextCredit - 100;
            return candidate;
          }
        }
        if (!queue.length) return undefined;
        credit = Math.min(nextCredit, 100);
        return queue.shift();
      },
      miss(word) {
        if (word.group && !queue.includes(word)) queue.push(word);
      }
    };
  }

  function victoryKids(container, files, animate, wait) {
    const bag = shuffleBag(files);
    return {
      async celebrate({effect, praise, fallback}) {
        const source = bag.draw();
        if (!source) {
          await Promise.all([wait(2700), fallback(), effect().then(praise)]);
          return;
        }

        const image = new Image();
        image.alt = 'Победная картинка с юными призёрами';
        image.src = source;
        try {
          await Promise.race([
            image.decode(),
            wait(1500).then(() => { throw new Error('Image load timeout'); })
          ]);
        } catch {
          await Promise.all([wait(2700), fallback(), effect().then(praise)]);
          return;
        }

        const overlay = document.createElement('div');
        overlay.className = 'victory-kids';
        overlay.setAttribute('role','status');
        const medallion = document.createElement('div');
        medallion.className = 'victory-medallion';
        medallion.append(image);
        overlay.append(medallion);
        container.append(overlay);
        const confetti = [];
        for (let i=0;i<24;i++) {
          const particle=document.createElement('span');
          particle.className='victory-confetti';
          particle.textContent=i%3===0?'✦':'';
          particle.style.setProperty('--color',['#ffe070','#ff91b5','#a4f5c2','#c9a5ff'][i%4]);
          particle.style.left=20+Math.random()*60+'%';
          particle.style.top=25+Math.random()*40+'%';
          overlay.append(particle);
          const x=(Math.random()-.5)*210;
          const y=55+Math.random()*100;
          confetti.push(animate(particle,[{opacity:1,transform:'scale(.4)'},{opacity:0,transform:'translate('+x+'px,'+y+'px) rotate(190deg)'}],910));
        }
        try {
          await Promise.all([
            wait(2700),
            animate(medallion,[{scale:.68,opacity:0},{scale:1.07,opacity:1,offset:.60},{scale:.98,offset:.83},{scale:1,opacity:1}],410),
            ...confetti,
            effect().then(praise)
          ]);
        } finally {
          overlay.remove();
        }
      }
    };
  }

  return {shuffleBag,wordStream,victoryKids};
})();
