/* ==================================================
   KONFIGURASI
================================================== */

const WEDDING_CONFIG = {

  bride: "Mutiara",

  groom: "Fikram",

  eventDate:
    "2026-09-19T08:00:00+07:00",

  wishKey:
    "fikar_sarah_wishes_v2"

};


/* ==================================================
   NAMA TAMU
================================================== */

function getGuestName() {

  const params =
    new URLSearchParams(
      window.location.search
    );

  return (
    params.get("to") ||
    "Tamu Undangan"
  );

}


const guestName =
  document.getElementById(
    "guestName"
  );


if (guestName) {

  guestName.textContent =
    getGuestName();

}


/* ==================================================
   BUKA UNDANGAN
================================================== */

function openInvitation() {

  const lobby =
    document.getElementById(
      "lobby"
    );

  if (!lobby) return;


  lobby.classList.add("hide");


  setTimeout(() => {

    const query =
      window.location.search;

    window.location.href =
      "isi.html" + query;

  }, 800);

}


/* ==================================================
   PARTIKEL EMAS
================================================== */

function createParticles(canvasId) {

  const canvas =
    document.getElementById(
      canvasId
    );

  if (!canvas) return;


  const ctx =
    canvas.getContext("2d");


  let particles = [];


  function getCount() {

    return window.innerWidth < 600
      ? 45
      : 90;

  }


  let count =
    getCount();


  function resize() {

    canvas.width =
      window.innerWidth;

    canvas.height =
      window.innerHeight;

    count =
      getCount();

    init();

  }


  function init() {

    particles = [];


    for (
      let i = 0;
      i < count;
      i++
    ) {

      particles.push({

        x:
          Math.random() *
          canvas.width,

        y:
          Math.random() *
          canvas.height,

        radius:
          Math.random() * 2.2
          + 0.4,

        vx:
          (Math.random() - 0.5)
          * 0.35,

        vy:
          -(Math.random() * 0.5
          + 0.1),

        alpha:
          Math.random() * 0.6
          + 0.25,

        angle:
          Math.random()
          * Math.PI * 2,

        speed:
          Math.random() * 0.02
          + 0.005

      });

    }

  }


  resize();


  window.addEventListener(
    "resize",
    resize
  );


  function animate() {

    ctx.clearRect(
      0,
      0,
      canvas.width,
      canvas.height
    );


    particles.forEach(p => {

      p.x += p.vx;

      p.y += p.vy;

      p.angle += p.speed;


      const flicker =
        0.65 +
        Math.sin(p.angle)
        * 0.35;


      if (p.y < -10) {

        p.y =
          canvas.height + 10;

        p.x =
          Math.random()
          * canvas.width;

      }


      if (p.x < -10) {

        p.x =
          canvas.width + 10;

      }


      if (
        p.x >
        canvas.width + 10
      ) {

        p.x = -10;

      }


      const gradient =
        ctx.createRadialGradient(

          p.x,
          p.y,
          0,

          p.x,
          p.y,
          p.radius * 5

        );


      gradient.addColorStop(

        0,

        `rgba(
          255,
          230,
          160,
          ${p.alpha * flicker}
        )`

      );


      gradient.addColorStop(

        0.4,

        `rgba(
          201,
          169,
          110,
          ${p.alpha * flicker * 0.6}
        )`

      );


      gradient.addColorStop(

        1,

        "rgba(201,169,110,0)"

      );


      ctx.fillStyle =
        gradient;


      ctx.beginPath();


      ctx.arc(

        p.x,
        p.y,
        p.radius * 5,

        0,
        Math.PI * 2

      );


      ctx.fill();


      ctx.fillStyle =

        `rgba(
          255,
          245,
          210,
          ${p.alpha * flicker}
        )`;


      ctx.beginPath();


      ctx.arc(

        p.x,
        p.y,
        p.radius,

        0,
        Math.PI * 2

      );


      ctx.fill();

    });


    requestAnimationFrame(
      animate
    );

  }


  animate();

}


createParticles(
  "lobbyParticles"
);


createParticles(
  "contentParticles"
);


/* ==================================================
   MUSIK
================================================== */

const music =
  document.getElementById(
    "bgMusic"
  );


const musicButton =
  document.getElementById(
    "musicButton"
  );


function toggleMusic() {

  if (!music) return;


  if (music.paused) {

    music.play()

      .then(() => {

        if (musicButton) {

          musicButton.textContent =
            "❚❚";

        }

      })

      .catch(() => {

        alert(
          "Musik tidak dapat diputar. Pastikan file assets/lagu.mp3 tersedia."
        );

      });

  } else {

    music.pause();


    if (musicButton) {

      musicButton.textContent =
        "▶";

    }

  }

}


/* ==================================================
   COUNTDOWN
================================================== */

const weddingDate =
  new Date(
    WEDDING_CONFIG.eventDate
  ).getTime();


function updateCountdown() {

  const daysElement =
    document.getElementById(
      "days"
    );


  if (!daysElement) return;


  const now =
    Date.now();


  const distance =
    weddingDate - now;


  if (distance <= 0) {

    setCountdown(
      0,
      0,
      0,
      0
    );

    return;

  }


  const days =
    Math.floor(
      distance /
      (
        1000 *
        60 *
        60 *
        24
      )
    );


  const hours =
    Math.floor(

      (
        distance %
        (
          1000 *
          60 *
          60 *
          24
        )
      ) /

      (
        1000 *
        60 *
        60
      )

    );


  const minutes =
    Math.floor(

      (
        distance %
        (
          1000 *
          60 *
          60
        )
      ) /

      (
        1000 *
        60
      )

    );


  const seconds =
    Math.floor(

      (
        distance %
        (
          1000 *
          60
        )
      ) /

      1000

    );


  setCountdown(
    days,
    hours,
    minutes,
    seconds
  );

}


function setCountdown(
  days,
  hours,
  minutes,
  seconds
) {

  const elements = {

    days:
      document.getElementById(
        "days"
      ),

    hours:
      document.getElementById(
        "hours"
      ),

    minutes:
      document.getElementById(
        "minutes"
      ),

    seconds:
      document.getElementById(
        "seconds"
      )

  };


  if (elements.days)

    elements.days.textContent =
      String(days)
      .padStart(2, "0");


  if (elements.hours)

    elements.hours.textContent =
      String(hours)
      .padStart(2, "0");


  if (elements.minutes)

    elements.minutes.textContent =
      String(minutes)
      .padStart(2, "0");


  if (elements.seconds)

    elements.seconds.textContent =
      String(seconds)
      .padStart(2, "0");

}


updateCountdown();


setInterval(
  updateCountdown,
  1000
);


/* ==================================================
   AMBIL UCAPAN
================================================== */

function getWishes() {

  try {

    return JSON.parse(

      localStorage.getItem(
        WEDDING_CONFIG.wishKey
      )

    ) || [];

  }

  catch {

    return [];

  }

}


/* ==================================================
   KIRIM UCAPAN
================================================== */

function sendWish(event) {

  event.preventDefault();


  const nameElement =
    document.getElementById(
      "wishName"
    );


  const messageElement =
    document.getElementById(
      "wishMessage"
    );


  const attendanceElement =
    document.querySelector(
      'input[name="attendance"]:checked'
    );


  const name =
    nameElement.value.trim();


  const message =
    messageElement.value.trim();


  const attendance =
    attendanceElement
      ? attendanceElement.value
      : "";


  if (!name) {

    alert(
      "Nama harus diisi."
    );

    return;

  }


  if (!attendance) {

    alert(
      "Silakan pilih konfirmasi kehadiran."
    );

    return;

  }


  if (!message) {

    alert(
      "Ucapan harus diisi."
    );

    return;

  }


  const newWish = {

    name:
      name,

    message:
      message,

    attendance:
      attendance,

    time:
      new Date()
        .toLocaleString(
          "id-ID"
        )

  };


  const wishes =
    getWishes();


  wishes.unshift(
    newWish
  );


  localStorage.setItem(

    WEDDING_CONFIG.wishKey,

    JSON.stringify(
      wishes
    )

  );


  nameElement.value =
    "";


  messageElement.value =
    "";


  if (attendanceElement) {

    attendanceElement.checked =
      false;

  }


  tampilkanUcapan();


  alert(
    "Ucapan berhasil dikirim. Terima kasih!"
  );

}


/* ==================================================
   TAMPILKAN UCAPAN
================================================== */

function tampilkanUcapan() {

  const list =
    document.getElementById(
      "wishList"
    );


  if (!list) return;


  const wishes =
    getWishes();


  list.innerHTML =
    "";


  if (wishes.length === 0) {

    list.innerHTML = `

      <div class="empty-wish">

        Belum ada ucapan.
        Jadilah yang pertama
        memberikan ucapan 🤍

      </div>

    `;

  }


  wishes.forEach(
    wish => {

      const item =
        document.createElement(
          "div"
        );


      item.className =
        "wish";


      item.innerHTML = `

        <strong>
          ${escapeHTML(wish.name)}
        </strong>

        <span class="wish-attendance">
          ${escapeHTML(
            wish.attendance ||
            "Belum Tahu"
          )}
        </span>

        <p>
          ${escapeHTML(wish.message)}
        </p>

        <span class="wish-time">
          ${escapeHTML(wish.time)}
        </span>

      `;


      list.appendChild(
        item
      );

    }

  );


  updateAttendanceStats(
    wishes
  );

}


/* ==================================================
   STATISTIK KEHADIRAN
================================================== */

function updateAttendanceStats(
  wishes
) {

  let hadir = 0;

  let tidakHadir = 0;

  let belumTahu = 0;


  wishes.forEach(
    wish => {

      if (
        wish.attendance ===
        "Hadir"
      ) {

        hadir++;

      }

      else if (
        wish.attendance ===
        "Berhalangan Hadir"
      ) {

        tidakHadir++;

      }

      else {

        belumTahu++;

      }

    }
  );


  const total =
    hadir +
    tidakHadir +
    belumTahu;


  let hadirPercent = 0;

  let tidakHadirPercent = 0;

  let belumTahuPercent = 0;


  if (total > 0) {

    hadirPercent =
      Math.round(
        hadir / total * 100
      );


    tidakHadirPercent =
      Math.round(
        tidakHadir / total * 100
      );


    belumTahuPercent =
      100 -
      hadirPercent -
      tidakHadirPercent;

  }


  const hadirElement =
    document.getElementById(
      "hadirPercent"
    );


  const tidakHadirElement =
    document.getElementById(
      "tidakHadirPercent"
    );


  const belumTahuElement =
    document.getElementById(
      "belumTahuPercent"
    );


  const totalElement =
    document.getElementById(
      "attendanceTotal"
    );


  if (hadirElement)

    hadirElement.textContent =
      hadirPercent + "%";


  if (tidakHadirElement)

    tidakHadirElement.textContent =
      tidakHadirPercent + "%";


  if (belumTahuElement)

    belumTahuElement.textContent =
      belumTahuPercent + "%";


  if (totalElement)

    totalElement.textContent =
      total;


  window.attendanceData = {

    hadir:
      hadirPercent,

    tidakHadir:
      tidakHadirPercent,

    belumTahu:
      belumTahuPercent

  };


  updateAttendanceChart();

}


/* ==================================================
   PIE CHART
================================================== */

function updateAttendanceChart() {

  const chart =
    document.getElementById(
      "pieChart"
    );


  if (!chart) return;


  const data =
    window.attendanceData || {

      hadir: 0,

      tidakHadir: 0,

      belumTahu: 0

    };


  const hadir =
    data.hadir;


  const tidakHadir =
    data.tidakHadir;


  const belumTahu =
    data.belumTahu;


  const hadirEnd =
    hadir;


  const tidakHadirEnd =
    hadir +
    tidakHadir;


  chart.style.background =

    `conic-gradient(

      #f5b900
      0%
      ${hadirEnd}%,

      #ff3333
      ${hadirEnd}%
      ${tidakHadirEnd}%,

      #5720e8
      ${tidakHadirEnd}%
      100%

    )`;


  const select =
    document.getElementById(
      "attendanceFilter"
    );


  const selected =
    select
      ? select.value
      : "Hadir";


  let percentage = 0;

  let label = "Hadir";


  if (
    selected ===
    "Hadir"
  ) {

    percentage =
      hadir;

    label =
      "Hadir";

  }


  else if (
    selected ===
    "Berhalangan Hadir"
  ) {

    percentage =
      tidakHadir;

    label =
      "Tidak Hadir";

  }


  else {

    percentage =
      belumTahu;

    label =
      "Belum Tahu";

  }


  const percentElement =
    document.getElementById(
      "selectedPercent"
    );


  const labelElement =
    document.getElementById(
      "selectedLabel"
    );


  if (percentElement)

    percentElement.textContent =
      percentage + "%";


  if (labelElement)

    labelElement.textContent =
      label;

}


/* ==================================================
   KEAMANAN HTML
================================================== */

function escapeHTML(text) {

  const div =
    document.createElement(
      "div"
    );


  div.textContent =
    text;


  return div.innerHTML;

}


/* ==================================================
   SALIN REKENING
================================================== */

function copyAccount() {

  const account =
    document.getElementById(
      "accountNumber"
    );


  if (!account) return;


  const number =
    account.textContent.trim();


  if (
    navigator.clipboard &&
    navigator.clipboard.writeText
  ) {

    navigator.clipboard
      .writeText(number)

      .then(() => {

        alert(
          "Nomor rekening berhasil disalin!"
        );

      })

      .catch(() => {

        alert(
          "Nomor rekening: " +
          number
        );

      });

  }

  else {

    alert(
      "Nomor rekening: " +
      number
    );

  }

}


/* ==================================================
   SAAT HALAMAN SELESAI DIMUAT
================================================== */

document.addEventListener(
  "DOMContentLoaded",
  () => {

    tampilkanUcapan();

    updateAttendanceChart();

  }
);