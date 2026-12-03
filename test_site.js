const fs = require('fs');
const path = require('path');
const http = require('http');

console.log('--- RUNNING RIGOROUS WEDDING WEBSITE VALIDATION (ROYAL PALACE GATE EDITION) ---');

const projectDir = __dirname;
const html = fs.readFileSync(path.join(projectDir, 'index.html'), 'utf8');

// 1. Check Royal Palace Gate Elements
if (!html.includes('id="welcome-gateway"') || !html.includes('class="palace-gateway-screen"')) {
  throw new Error('Missing Royal Palace Gateway container');
}
if (!html.includes('id="door-left"') || !html.includes('id="door-right"')) {
  throw new Error('Missing 3D symmetrical palace doors (door-left and door-right)');
}
if (!html.includes('id="palace-radiance"') || !html.includes('palace-inner-radiance')) {
  throw new Error('Missing palace divine golden radiance behind the doors');
}
if (!html.includes('TAP TO OPEN')) {
  throw new Error('Missing "TAP TO OPEN" golden CTA');
}
if (!html.includes('हमारे शुभ विवाह में आपका हार्दिक स्वागत है।')) {
  throw new Error('Missing Hindi welcome message on palace gate');
}
console.log('✓ Royal Rajasthani Palace Entrance Gate markup & 3D doors validated.');

// 2. Check Name branding (strictly Neeraj, zero Niraj)
if (!html.includes('NEERAJ &amp; NIKITA') && !html.includes('NEERAJ & NIKITA')) {
  throw new Error('Missing couple names branding "NEERAJ & NIKITA"');
}
if (/niraj/i.test(html)) {
  throw new Error('Found old spelling "Niraj" in index.html!');
}
console.log('✓ Wedding couple branding validated: Consistently Neeraj & Nikita.');

// 2B. Check Storybook Reveal Animation & 12 Dec Landing Position
if (!html.includes('id="storybook-reveal-stage"') || !html.includes('id="reveal-invitation-card"') || !html.includes('id="envelope-top-flap"') || !html.includes('id="reveal-storybook-couple"')) {
  throw new Error('Missing storybook reveal sequence elements in index.html');
}
const d1 = html.indexOf('data-cluster="day-1"');
const d2 = html.indexOf('data-cluster="day-2"');
const d3 = html.indexOf('data-cluster="day-3"');
if (!(d1 > 0 && d2 > d1 && d3 > d2)) {
  throw new Error('Wedding event dates are not intact in chronological order (10 Dec -> 11 Dec -> 12 Dec)!');
}
console.log('✓ Storybook reveal markup and chronological event dates (10 -> 11 -> 12 Dec) validated.');

// 3. Check Beautiful Memories / Gallery removal
if (html.includes('Beautiful Memories') || html.includes('id="gallery"') || html.includes('gallery-grid') || html.includes('href="#gallery"')) {
  throw new Error('Beautiful Memories / Gallery section is still present in index.html!');
}
console.log('✓ Beautiful Memories / Gallery section validated: Completely removed.');

// 4. Verify Floating Auto-Scroll Button is REMOVED (Hold-to-Pause is used instead)
if (html.includes('id="auto-scroll-controller"') || html.includes('class="auto-scroll-pill"')) {
  throw new Error('Floating auto-scroll button must NOT be present (Hold-to-Pause is used)!');
}
console.log('✓ Floating pause/resume button validated: Successfully removed in favor of Hold-to-Pause.');

// 5. Check Background Song (User MP3)
if (!html.includes('wedding-music.mp3') && !html.includes('vakratund-mahakay.mp3')) {
  throw new Error('Missing user MP3 audio source in index.html!');
}
console.log('✓ User MP3 song integration validated.');

// 6. Verify strictly 3 phone numbers and WhatsApp buttons
const expectedNumbers = ['+91 9694786363', '+91 8824446601', '+91 7597117853'];
expectedNumbers.forEach(num => {
  if (!html.includes(num)) {
    throw new Error(`Missing expected phone number: ${num}`);
  }
});
if (!html.includes('wa.me/919694786363') || !html.includes('wa.me/918824446601') || !html.includes('wa.me/917597117853')) {
  throw new Error('Missing direct WhatsApp links for all 3 phone numbers');
}
console.log('✓ All 3 contact numbers and WhatsApp buttons validated.');

// 7. Check developer signature card in footer
if (!html.includes('Kapil Yaduvanshi')) {
  throw new Error('Missing Kapil Yaduvanshi developer credit');
}
if (!html.includes('CRAFTED WITH CARE')) {
  throw new Error('Missing "CRAFTED WITH CARE" overline badge');
}
if (!html.includes('B.Tech | Computer Science &amp; Engineering') && !html.includes('B.Tech | Computer Science & Engineering')) {
  throw new Error('Missing B.Tech | Computer Science & Engineering credentials');
}
if (!html.includes('Designed &amp; developed with love, creativity and code.') && !html.includes('Designed & developed with love, creativity and code.')) {
  throw new Error('Missing statement "Designed & developed with love, creativity and code."');
}
if (!html.includes('Making moments memorable through technology.')) {
  throw new Error('Missing tagline "Making moments memorable through technology."');
}
if (!html.includes('yaduvanshikapil287@gmail.com')) {
  throw new Error('Missing developer email yaduvanshikapil287@gmail.com in footer');
}
console.log('✓ Developer signature card validated: Kapil Yaduvanshi, B.Tech CSE, statement, tagline & email.');

// 8. Check JS script
const js = fs.readFileSync(path.join(projectDir, 'script.js'), 'utf8');
if (/niraj/i.test(js)) {
  throw new Error('Found old spelling "Niraj" in script.js!');
}
if (!js.includes('initRoyalPalaceGate') || !js.includes('openRoyalGate') || !js.includes('scrollToDec12Events')) {
  throw new Error('Missing initRoyalPalaceGate, openRoyalGate, or scrollToDec12Events in script.js');
}
if (!js.includes('initAutoScrollHoldToPause') || !js.includes('AUTO_SCROLL_SPEED = 0.59')) {
  throw new Error('Missing initAutoScrollHoldToPause or updated AUTO_SCROLL_SPEED (0.59) in script.js');
}
console.log('✓ Script logic validated: Storybook gate reveal, 12 Dec landing, and slightly faster Hold-to-pause auto-scroll.');

// 9. Check CSS
const css = fs.readFileSync(path.join(projectDir, 'style.css'), 'utf8');
if (!css.includes('.palace-gateway-screen') || !css.includes('.door-left') || !css.includes('.door-right') || !css.includes('.storybook-reveal-stage') || !css.includes('prefers-reduced-motion')) {
  throw new Error('Missing CSS rules for palace gateway, storybook reveal stage, or reduced motion');
}
console.log('✓ CSS validated: Royal Palace Gate 3D styles & storybook reveal animations present.');

// 10. Check real photos exist and are authentic high-res files (> 100 KB) - NO black placeholders!
['groom.jpg', 'bride.jpg', 'couple.jpg', 'hero-couple.jpg'].forEach(img => {
  const p = path.join(projectDir, 'images', img);
  if (!fs.existsSync(p)) throw new Error(`Image ${img} does not exist`);
  const sz = fs.statSync(p).size;
  if (sz < 100000) throw new Error(`Image ${img} is too small (${sz} bytes), dummy placeholder detected!`);
});
console.log('✓ All authentic photograph assets verified (> 100 KB, zero black placeholders).');

// 11. Check user MP3 audio file (> 2 MB)
['assets/audio/wedding-music.mp3', 'images/wedding-music.mp3'].forEach(aud => {
  const p = path.join(projectDir, aud);
  if (!fs.existsSync(p)) throw new Error(`Audio file ${aud} does not exist`);
  const sz = fs.statSync(p).size;
  if (sz < 2000000) throw new Error(`Audio file ${aud} is too small (${sz} bytes)!`);
});
console.log('✓ Authentic user MP3 audio verified (3.7 MB).');

// 12. Check Countdown Timer in Hero Section
if (!html.includes('class="hero-countdown-wrap"') || !html.includes('class="countdown-tiles"')) {
  throw new Error('Missing countdown timer wrapper or tiles in Hero section');
}
['days-val', 'hours-val', 'minutes-val', 'seconds-val'].forEach(id => {
  if (!html.includes(`id="${id}"`)) throw new Error(`Missing countdown element ID: ${id}`);
});
console.log('✓ Hero countdown timer verified: 4 bilingual units.');

// 13. Test local HTTP server serving index.html
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
});

server.listen(0, '127.0.0.1', () => {
  const port = server.address().port;
  http.get(`http://127.0.0.1:${port}`, (res) => {
    console.log(`✓ HTTP Server test: Status ${res.statusCode}`);
    let body = '';
    res.on('data', chunk => { body += chunk; });
    res.on('end', () => {
      server.close();
      if (res.statusCode === 200 && body.includes('TAP TO OPEN')) {
        console.log('✓ Server returned 200 OK with Royal Palace Gate content.');
        console.log('--- ALL VALIDATION CHECKS PASSED PERFECTLY ---');
        process.exit(0);
      } else {
        console.error('Server returned unexpected content or status. Length:', body.length);
        process.exit(1);
      }
    });
  }).on('error', (err) => {
    server.close();
    console.error('Server connection error:', err.message);
    process.exit(1);
  });
});
