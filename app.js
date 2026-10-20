const $ = (id) => document.getElementById(id);
const students = {
  SA2026001: {name:"Demo Student", group:"MPC", year:"First Year", attendance:92, subjects:[["English",88],["Sanskrit",91],["Mathematics IA",95],["Mathematics IB",89],["Physics",84],["Chemistry",87]]},
  SA2026002: {name:"Demo Student Two", group:"BiPC", year:"Second Year", attendance:89, subjects:[["English",82],["Botany",90],["Zoology",86],["Physics",78],["Chemistry",88]]}
};
$("menuToggle").addEventListener("click", () => $("mainNav").classList.toggle("open"));
document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => $("mainNav").classList.remove("open")));

$("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const role = $("role").value, username = $("username").value.trim().toUpperCase(), password = $("password").value;
  if (role === "admin" && username === "ADMIN" && password === "admin123") {
    $("loginMessage").textContent = "Admin demo login successful. Scroll to the admin tools below.";
    showAdminPanel();
  } else if (role === "student" && students[username] && password === "student123") {
    const s = students[username];
    $("loginMessage").textContent = `Welcome, ${s.name}! Dashboard details are shown below.`;
    showStudentPanel(s, username);
  } else {
    $("loginMessage").textContent = "Login not recognized. Use the demo credentials listed in README.txt.";
    $("loginMessage").style.color = "#b42318";
  }
});
function showStudentPanel(s, reg) {
  let panel = $("accountPanel");
  if (!panel) { panel = document.createElement("section"); panel.id = "accountPanel"; panel.className = "section"; $("login").after(panel); }
  panel.innerHTML = `<div class="section-heading"><div><span class="eyebrow">PERSONAL DASHBOARD</span><h2>${s.name}</h2></div><p>Registration No: ${reg}</p></div>
  <div class="service-grid">
    <div class="service-card"><span class="eyebrow">CLASS</span><h3>${s.year}</h3><p>Group: ${s.group}</p></div>
    <div class="service-card"><span class="eyebrow">ATTENDANCE</span><h3>${s.attendance}%</h3><p>Sample attendance record</p></div>
    <div class="service-card"><span class="eyebrow">EXAMS</span><h3>View marks</h3><p>Use the results search to view subject-wise sample marks.</p></div>
    <div class="service-card"><span class="eyebrow">HALL TICKET</span><h3>Not published</h3><p>Hall-ticket status is a demo placeholder.</p></div>
  </div><h3 style="margin-top:28px;color:#142d4e">Subject list</h3><div class="result-output"><table class="result-table"><thead><tr><th>Subject</th><th>Sample marks</th></tr></thead><tbody>${s.subjects.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}/100</td></tr>`).join("")}</tbody></table></div>`;
  panel.scrollIntoView({behavior:"smooth",block:"start"});
}
function showAdminPanel() {
  let panel = $("accountPanel");
  if (!panel) { panel = document.createElement("section"); panel.id = "accountPanel"; panel.className = "section"; $("login").after(panel); }
  panel.innerHTML = `<div class="section-heading"><div><span class="eyebrow">ADMIN DEMO</span><h2>Portal Management</h2></div><p>Local prototype tools only</p></div>
  <div class="service-grid"><div class="service-card"><h3>Student records</h3><p>${Object.keys(students).length} sample student records loaded.</p></div><div class="service-card"><h3>Results</h3><p>Search sample results in the Results section.</p></div><div class="service-card"><h3>Notifications</h3><p>Add a notice to the visible demo notice board.</p></div><div class="service-card"><h3>Applications</h3><p>Exam applications submitted in this browser are shown as confirmations only.</p></div></div>
  <form class="application-form" id="noticeForm" style="margin-top:24px"><div class="field wide"><label for="newNotice">New notice title</label><input id="newNotice" required placeholder="Enter announcement title"></div><div class="field wide"><label for="noticeText">Notice details</label><input id="noticeText" required placeholder="Enter announcement details"></div><div class="field wide"><button class="btn primary">Publish demo notice</button><p class="form-message" id="noticeMessage"></p></div></form>`;
  $("noticeForm").addEventListener("submit", e => {e.preventDefault();const article=document.createElement("article");article.className="notice-item";article.innerHTML=`<span class="notice-date">NEW</span><div><h3></h3><p></p></div><span class="tag">Admin demo</span>`;article.querySelector("h3").textContent=$("newNotice").value;article.querySelector("p").textContent=$("noticeText").value;$("noticeList").prepend(article);$("noticeMessage").textContent="Demo notice added to this page.";});
  panel.scrollIntoView({behavior:"smooth",block:"start"});
}
$("resultForm").addEventListener("submit", e => {
  e.preventDefault();
  const reg = $("resultReg").value.trim().toUpperCase(), year = $("resultYear").value, s = students[reg];
  if (!s || s.year !== year) {$("resultOutput").innerHTML='<div class="empty-state">No sample result found for that registration number and year. Try SA2026001 (First Year) or SA2026002 (Second Year).</div>';return;}
  const total=s.subjects.reduce((n,x)=>n+x[1],0), max=s.subjects.length*100;
  $("resultOutput").innerHTML=`<div class="result-card"><div class="result-card-head"><div><h3>${s.name}</h3><small>${reg} · ${s.group} · ${s.year}</small></div><span>DEMO RESULT</span></div><table class="result-table"><thead><tr><th>Subject</th><th>Marks</th><th>Status</th></tr></thead><tbody>${s.subjects.map(x=>`<tr><td>${x[0]}</td><td>${x[1]}/100</td><td class="pass">${x[1]>=35?"Pass":"Needs review"}</td></tr>`).join("")}<tr><th>Total</th><th>${total}/${max}</th><th>${Math.round(total/max*100)}%</th></tr></tbody></table></div>`;
});
$("examForm").addEventListener("submit", e => {e.preventDefault();$("applicationMessage").textContent=`Demo application recorded on this page for ${$("appName").value} (${ $("appReg").value.toUpperCase() }). No official submission or fee payment has occurred.`;});
