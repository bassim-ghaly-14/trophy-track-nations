// ===== بيانات تاريخية نموذجية =====
const editions = [
  { year: 2025,
     worldCup: '',
     euro: '',
     afcon: 'Senegal',
     asiancup: '',
     america: '',
     concacaf: 'Mexico',
     conf: ''
     },
  { year: 2024, worldCup: '', euro: 'Spain', afcon: '',asiancup: '', america: 'Argentina', concacaf: '',conf: '' },
  { year: 2023, worldCup: '', euro: '', afcon: 'Ivory Coast',asiancup: 'Qatar', america: '', concacaf: 'Mexico',conf: '' },
  { year: 2022, worldCup: 'Argentina', euro: '', afcon: '',asiancup: '', america: '', concacaf: '',conf: '' },
  { year: 2021, worldCup: '', euro: '', afcon: 'Senegal',asiancup: '', america: 'Argentina', concacaf: 'United States',conf: '' },
  { year: 2020, worldCup: '', euro: 'Italy', afcon: '',asiancup: '', america: '', concacaf: '',conf: '' },
  { year: 2019, worldCup: '', euro: '', afcon: 'Algeria',asiancup: 'Qatar', america: 'Brazil', concacaf: 'Mexico',conf: '' },
  { year: 2018, worldCup: 'France', euro: '', afcon: '',asiancup: '', america: '', concacaf: '',conf: '' },
  { year: 2017, worldCup: '', euro: '', afcon: 'Cameroon',asiancup: '', america: '', concacaf: 'United States',conf: 'Germany' },
  { year: 2016, worldCup: '', euro: 'Portugal', afcon: '',asiancup: '', america: 'Chile', concacaf: '',conf: '' },
  { year: 2015, worldCup: '', euro: '', afcon: 'Ivory Coast',asiancup: 'Australia', america: 'Chile', concacaf: 'Mexico',conf: '' },
  { year: 2014, worldCup: 'Germany', euro: '', afcon: '',asiancup: '', america: '', concacaf: '',conf: '' },
  { year: 2013, worldCup: '', euro: '', afcon: 'Nigeria',asiancup: '', america: '', concacaf: 'United States',conf: 'Brazil' },
  { year: 2012, worldCup: '', euro: 'Spain', afcon: 'Zambia',asiancup: '', america: '', concacaf: '',conf: '' },
  { year: 2011, worldCup: '', euro: '', afcon: '',asiancup: 'Japan', america: 'Uruguay', concacaf: 'Mexico',conf: '' },
  { year: 2010, worldCup: 'Spain', euro: '', afcon: 'Egypt',asiancup: '', america: '', concacaf: '',conf: '' },
  { year: 2009, worldCup: '', euro: '', afcon: '',asiancup: '', america: '', concacaf: 'Mexico',conf: 'Brazil' },
  { year: 2008, worldCup: '', euro: 'Spain', afcon: 'Egypt',asiancup: '', america: '', concacaf: '',conf: '' },
  { year: 2007, worldCup: '', euro: '', afcon: '',asiancup: 'Iraq', america: 'Brazil', concacaf: 'United States',conf: '' },
  { year: 2006, worldCup: 'Italy', euro: '', afcon: 'Egypt',asiancup: '', america: '', concacaf: '',conf: '' },
  { year: 2005, worldCup: '', euro: '', afcon: '',asiancup: '', america: '', concacaf: 'United States',conf: 'Brazil' },
  { year: 2004, worldCup: '', euro: 'Greece', afcon: 'Tunisia',asiancup: 'Japan', america: 'Brazil', concacaf: '',conf: '' },
  { year: 2003, worldCup: '', euro: '', afcon: '',asiancup: '', america: '', concacaf: 'Mexico',conf: 'France' },
  { year: 2002, worldCup: 'Brazil', euro: '', afcon: 'Cameroon',asiancup: '', america: '', concacaf: 'United States',conf: '' },
  { year: 2001, worldCup: '', euro: '', afcon: '',asiancup: '', america: 'Colombia', concacaf: '',conf: 'France' },
  { year: 2000, worldCup: '', euro: 'France', afcon: 'Cameroon',asiancup: 'Japan', america: '', concacaf: 'Canada',conf: '' },
];

// ===== إضافة البيانات للجدول =====
const tableBody = document.querySelector('#championsTable tbody');

editions.forEach(ed => {
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${ed.year}</td>
    <td onclick="openTournament('worldCup')">${ed.worldCup}</td>
    <td onclick="openTournament('euro')">${ed.euro}</td>
    <td onclick="openTournament('afcon')">${ed.afcon}</td>
    <td onclick="openTournament('asiancup')">${ed.asiancup}</td>
    <td onclick="openTournament('america')">${ed.america}</td>
    <td onclick="openTournament('concacaf')">${ed.concacaf}</td>
    <td onclick="openTournament('conf')">${ed.conf}</td>
  `;
  tableBody.appendChild(tr);
});

// ===== فتح صفحة البطولة عند الضغط =====
function openTournament(tournament) {
  window.location.href = `tournament.html?t=${tournament}`;
}
  // في نسخة MVP، هيفتح صفحة واحدة للبطولة

const ths = document.querySelectorAll("#championsTable th");
ths.forEach(th =>{
  const link = th.getAttribute("data-link");
  if (link){
    th.computedStyleMap.cursor = "pointer";
    th.addEventListener("click", () => {
      window.location.href = link;
    });
  }
});
// chef-belly