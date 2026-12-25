// ===== All 19 Grade 11 (CDC Nepal) HTML Practicals =====
const PRACTICALS = [
  {
    num: 1,
    file: "01_basic_structure.html",
    title: "Basic HTML Document Structure",
    concept: "<!DOCTYPE html>, <html>, <head>, <title>, <body>",
    tabTitle: "My First Web Page",
    code: [
      "<!DOCTYPE html> <!-- Tells the browser this document uses HTML5 -->",
      "<html> <!-- Root element that wraps the entire web page -->",
      "<head> <!-- Holds hidden page info like title and styles -->",
      "    <title>My First Web Page</title> <!-- Shown on the browser tab -->",
      "</head>",
      "<body> <!-- Everything written here is visible on the web page -->",
      "    Welcome to Grade 11 Computer Science!",
      "</body>",
      "</html>"
    ],
    outputHtml: `<div>Welcome to Grade 11 Computer Science!</div>`
  },
  {
    num: 2,
    file: "02_bgcolor_text.html",
    title: "Background Color and Text Color",
    concept: "bgcolor and text attributes in <body>",
    tabTitle: "Background and Text Color",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>Background and Text Color</title>",
      "</head>",
      "<!-- bgcolor sets page background color; text sets default text color -->",
      '<body bgcolor="lightyellow" text="darkblue">',
      "    This page has a light yellow background and dark blue text.",
      "</body>",
      "</html>"
    ],
    outputHtml: `<div style="background:lightyellow; color:darkblue; padding:14px; border-radius:4px;">This page has a light yellow background and dark blue text.</div>`
  },
  {
    num: 3,
    file: "03_background_image.html",
    title: "Background Image",
    concept: "background attribute in <body>",
    tabTitle: "Background Image",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>Background Image</title>",
      "</head>",
      "<!-- background attribute tiles an image behind the page.",
      '     Make sure "nepal_bg.jpg" is saved in the SAME folder as this HTML file! -->',
      '<body background="nepal_bg.jpg" text="white">',
      "    <h1>Welcome to Nepal</h1>",
      "</body>",
      "</html>"
    ],
    outputHtml: `
      <div style="position:relative; border-radius:6px; overflow:hidden; height:170px; background:linear-gradient(180deg,#0f172a 0%,#1e3a8a 60%,#ea580c 100%);">
        <svg viewBox="0 0 600 170" preserveAspectRatio="none" style="position:absolute; inset:0; width:100%; height:100%;">
          <circle cx="490" cy="48" r="24" fill="#facc15"/>
          <polygon points="0,170 110,65 220,170" fill="#334155"/>
          <polygon points="110,65 82,92 100,88 110,100 124,86 138,92" fill="#ffffff"/>
          <polygon points="140,170 285,35 430,170" fill="#1e293b"/>
          <polygon points="285,35 248,72 272,66 285,82 302,65 322,72" fill="#ffffff"/>
          <polygon points="360,170 480,75 600,170" fill="#334155"/>
          <polygon points="480,75 456,96 474,92 484,102 498,91 508,96" fill="#ffffff"/>
          <polygon points="0,170 180,120 380,140 600,115 600,170" fill="#0f172a"/>
        </svg>
        <h1 style="position:relative; z-index:2; color:#ffffff; margin:0; padding:20px 24px; font-size:30px;">Welcome to Nepal</h1>
      </div>`
  },
  {
    num: 4,
    file: "04_headings.html",
    title: "Heading Tags and Alignment",
    concept: "<h1> to <h6> and the align attribute",
    tabTitle: "HTML Headings",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>HTML Headings</title>",
      "</head>",
      "<body>",
      "    <!-- h1 is the largest heading; h6 is the smallest -->",
      '    <h1 align="center">Heading Level 1 (Centered)</h1>',
      '    <h2 align="left">Heading Level 2 (Left)</h2>',
      '    <h3 align="right">Heading Level 3 (Right)</h3>',
      "    <h4>Heading Level 4</h4>",
      "    <h5>Heading Level 5</h5>",
      "    <h6>Heading Level 6</h6>",
      "</body>",
      "</html>"
    ],
    outputHtml: `
      <h1 style="text-align:center; margin:4px 0;">Heading Level 1 (Centered)</h1>
      <h2 style="text-align:left; margin:4px 0;">Heading Level 2 (Left)</h2>
      <h3 style="text-align:right; margin:4px 0;">Heading Level 3 (Right)</h3>
      <h4 style="margin:4px 0;">Heading Level 4</h4>
      <h5 style="margin:4px 0;">Heading Level 5</h5>
      <h6 style="margin:4px 0;">Heading Level 6</h6>`
  },
  {
    num: 5,
    file: "05_paragraph_br_hr.html",
    title: "Paragraph, Line Break, and Horizontal Rule",
    concept: "<p>, <br>, <hr> (Paired vs. Unpaired tags)",
    tabTitle: "Paragraph, BR and HR",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>Paragraph, BR and HR</title>",
      "</head>",
      "<body>",
      "    <p>HTML stands for HyperText Markup Language.</p>",
      "",
      "    <!-- <hr> is an unpaired (empty) tag that draws a horizontal divider line -->",
      '    <hr width="80%" color="blue">',
      "",
      "    <!-- <br> is an unpaired tag that forces text onto the next line -->",
      "    <p>",
      "        Name: Aarav Sharma <br>",
      "        Class: Grade 11 <br>",
      "        Subject: Computer Science",
      "    </p>",
      "</body>",
      "</html>"
    ],
    outputHtml: `
      <p style="margin-top:0;">HTML stands for HyperText Markup Language.</p>
      <hr style="width:80%; border:none; border-top:2px solid blue; margin:12px auto;">
      <p style="margin-bottom:0;">Name: Aarav Sharma<br>Class: Grade 11<br>Subject: Computer Science</p>`
  },
  {
    num: 6,
    file: "06_text_formatting.html",
    title: "Text Formatting Tags",
    concept: "<b>, <i>, <u>, <mark>, <big>, <small>",
    tabTitle: "Text Formatting",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>Text Formatting</title>",
      "</head>",
      "<body>",
      "    <p>This is <b>Bold</b> text.</p>",
      "    <p>This is <i>Italic</i> text.</p>",
      "    <p>This is <u>Underlined</u> text.</p>",
      "    <!-- <mark> highlights text with a yellow marker effect -->",
      "    <p>This is <mark>Highlighted</mark> text.</p>",
      "    <p>This is <big>Big</big> and <small>Small</small> text.</p>",
      "</body>",
      "</html>"
    ],
    outputHtml: `
      <p style="margin:6px 0;">This is <b>Bold</b> text.</p>
      <p style="margin:6px 0;">This is <i>Italic</i> text.</p>
      <p style="margin:6px 0;">This is <u>Underlined</u> text.</p>
      <p style="margin:6px 0;">This is <mark style="background:#fef08a; padding:0 3px;">Highlighted</mark> text.</p>
      <p style="margin:6px 0;">This is <span style="font-size:1.25em;">Big</span> and <span style="font-size:0.8em;">Small</span> text.</p>`
  },
  {
    num: 7,
    file: "07_sub_sup.html",
    title: "Subscript and Superscript",
    concept: "<sub> and <sup> (used for formulas)",
    tabTitle: "Subscript and Superscript",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>Subscript and Superscript</title>",
      "</head>",
      "<body>",
      "    <!-- <sub> lowers text below the baseline (used in chemistry) -->",
      "    <p>Chemical formula of Water: H<sub>2</sub>O</p>",
      "",
      "    <!-- <sup> raises text above the baseline (used in math powers) -->",
      "    <p>Algebraic formula: (a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup></p>",
      "</body>",
      "</html>"
    ],
    outputHtml: `
      <p style="margin:6px 0;">Chemical formula of Water: H<sub>2</sub>O</p>
      <p style="margin:6px 0;">Algebraic formula: (a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup></p>`
  },
  {
    num: 8,
    file: "08_font_tag.html",
    title: "Font Tag and Attributes",
    concept: "<font> with face, size (1–7), and color",
    tabTitle: "Font Tag",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>Font Tag</title>",
      "</head>",
      "<body>",
      "    <!-- size goes from 1 (smallest) to 7 (largest); default is 3 -->",
      '    <font face="Arial" size="5" color="green">',
      "        This text uses Arial font, size 5, and green color.",
      "    </font>",
      "    <br><br>",
      '    <font face="Times New Roman" size="6" color="red">',
      "        This text uses Times New Roman, size 6, and red color.",
      "    </font>",
      "</body>",
      "</html>"
    ],
    outputHtml: `
      <div style="font-family:Arial,sans-serif; font-size:22px; color:green;">This text uses Arial font, size 5, and green color.</div>
      <br>
      <div style="font-family:'Times New Roman',serif; font-size:28px; color:red;">This text uses Times New Roman, size 6, and red color.</div>`
  },
  {
    num: 9,
    file: "09_images.html",
    title: "Inserting Images",
    concept: "<img> with src, alt, width, height, border",
    tabTitle: "HTML Images",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>HTML Images</title>",
      "</head>",
      "<body>",
      "    <h2>Mount Everest</h2>",
      "    <!-- src = image file path; alt = text shown if image fails to load -->",
      '    <img src="everest.jpg" alt="Photo of Mount Everest" width="300" height="200" border="2">',
      "</body>",
      "</html>"
    ],
    outputHtml: `
      <h2 style="margin-top:0;">Mount Everest</h2>
      <div id="everestNormal">
        <svg width="300" height="200" viewBox="0 0 300 200" style="border:2px solid #000; display:block; max-width:100%;">
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0284c7"/>
              <stop offset="100%" stop-color="#bae6fd"/>
            </linearGradient>
          </defs>
          <rect width="300" height="200" fill="url(#skyGrad)"/>
          <circle cx="245" cy="40" r="18" fill="#fde047"/>
          <ellipse cx="70" cy="48" rx="30" ry="10" fill="#ffffff" opacity="0.9"/>
          <polygon points="10,200 150,35 290,200" fill="#334155"/>
          <polygon points="150,35 112,80 135,72 150,92 168,74 188,80" fill="#ffffff"/>
          <rect x="62" y="168" width="176" height="22" rx="11" fill="rgba(15,23,42,0.8)"/>
          <text x="150" y="183" fill="#ffffff" font-family="sans-serif" font-size="11" text-anchor="middle">Mt. Everest (8,848.86 m)</text>
        </svg>
      </div>
      <div id="everestBroken" class="hidden">
        <div class="broken-img-box">🖼️ Photo of Mount Everest</div>
      </div>
      <button type="button" class="sim-btn" onclick="toggleBrokenImg(this)">Simulate Broken Image (Show alt text)</button>`
  },
  {
    num: 10,
    file: "10_hyperlinks.html",
    title: "Creating Hyperlinks (Anchor Tag)",
    concept: '<a> with href and target="_blank"',
    tabTitle: "HTML Links",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>HTML Links</title>",
      "</head>",
      "<body>",
      "    <!-- href specifies the destination URL -->",
      '    <p><a href="https://www.google.com">Open Google (Same Tab)</a></p>',
      "",
      '    <!-- target="_blank" forces the link to open in a NEW browser tab -->',
      '    <p><a href="https://moecdc.gov.np" target="_blank">Open CDC Nepal (New Tab)</a></p>',
      "",
      "    <!-- Linking to another local HTML file you created -->",
      '    <p><a href="01_basic_structure.html">Go to Practical 1</a></p>',
      "</body>",
      "</html>"
    ],
    outputHtml: `
      <p style="margin:6px 0;"><a href="javascript:void(0)" style="color:blue; text-decoration:underline;">Open Google (Same Tab)</a></p>
      <p style="margin:6px 0;"><a href="javascript:void(0)" style="color:blue; text-decoration:underline;">Open CDC Nepal (New Tab)</a></p>
      <p style="margin:6px 0;"><a href="javascript:void(0)" style="color:blue; text-decoration:underline;">Go to Practical 1</a></p>`
  },
  {
    num: 11,
    file: "11_unordered_list.html",
    title: "Unordered List (Bulleted List)",
    concept: "<ul>, <li>, and type (disc, circle, square)",
    tabTitle: "Unordered List",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>Unordered List</title>",
      "</head>",
      "<body>",
      "    <h3>Popular Web Browsers</h3>",
      '    <!-- type can be "disc" (default), "circle", or "square" -->',
      '    <ul type="square">',
      "        <li>Google Chrome</li>",
      "        <li>Mozilla Firefox</li>",
      "        <li>Microsoft Edge</li>",
      "        <li>Apple Safari</li>",
      "    </ul>",
      "</body>",
      "</html>"
    ],
    outputHtml: `
      <h3 style="margin-top:0;">Popular Web Browsers</h3>
      <ul style="list-style-type:square; margin-bottom:0;">
        <li>Google Chrome</li>
        <li>Mozilla Firefox</li>
        <li>Microsoft Edge</li>
        <li>Apple Safari</li>
      </ul>`
  },
  {
    num: 12,
    file: "12_ordered_list.html",
    title: "Ordered List (Numbered List)",
    concept: "<ol>, <li>, type (1, A, a, I, i), and start",
    tabTitle: "Ordered List",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>Ordered List</title>",
      "</head>",
      "<body>",
      "    <h3>Steps to Create a Web Page</h3>",
      '    <!-- type="A" uses capital letters; start="1" begins from A -->',
      '    <ol type="A" start="1">',
      "        <li>Open Notepad or VS Code</li>",
      "        <li>Write HTML code</li>",
      "        <li>Save the file with .html extension</li>",
      "        <li>Open the file in a web browser</li>",
      "    </ol>",
      "</body>",
      "</html>"
    ],
    outputHtml: `
      <h3 style="margin-top:0;">Steps to Create a Web Page</h3>
      <ol type="A" start="1" style="margin-bottom:0;">
        <li>Open Notepad or VS Code</li>
        <li>Write HTML code</li>
        <li>Save the file with .html extension</li>
        <li>Open the file in a web browser</li>
      </ol>`
  },
  {
    num: 13,
    file: "13_definition_list.html",
    title: "Definition List",
    concept: "<dl>, <dt> (Term), <dd> (Description)",
    tabTitle: "Definition List",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>Definition List</title>",
      "</head>",
      "<body>",
      "    <h3>Web Terminology</h3>",
      "    <!-- dl = Definition List, dt = Term, dd = Description (indented) -->",
      "    <dl>",
      "        <dt><b>HTML</b></dt>",
      "        <dd>Standard markup language for creating web pages.</dd>",
      "",
      "        <dt><b>CSS</b></dt>",
      "        <dd>Stylesheet language used to design and style web pages.</dd>",
      "    </dl>",
      "</body>",
      "</html>"
    ],
    outputHtml: `
      <h3 style="margin-top:0;">Web Terminology</h3>
      <dl style="margin-bottom:0;">
        <dt><b>HTML</b></dt>
        <dd>Standard markup language for creating web pages.</dd>
        <dt style="margin-top:8px;"><b>CSS</b></dt>
        <dd>Stylesheet language used to design and style web pages.</dd>
      </dl>`
  },
  {
    num: 14,
    file: "14_basic_table.html",
    title: "Basic HTML Table",
    concept: "<table>, <tr>, <th>, <td>, and border",
    tabTitle: "Basic HTML Table",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>Basic HTML Table</title>",
      "</head>",
      "<body>",
      "    <h3>Student Marks</h3>",
      '    <!-- border="1" makes table grid lines visible -->',
      '    <table border="1">',
      "        <tr> <!-- Table Row -->",
      "            <th>Roll No</th> <!-- Table Header (bold & centered) -->",
      "            <th>Name</th>",
      "            <th>Marks</th>",
      "        </tr>",
      "        <tr>",
      "            <td>101</td> <!-- Table Data cell -->",
      "            <td>Sita Rai</td>",
      "            <td>88</td>",
      "        </tr>",
      "        <tr>",
      "            <td>102</td>",
      "            <td>Ramesh Thapa</td>",
      "            <td>92</td>",
      "        </tr>",
      "    </table>",
      "</body>",
      "</html>"
    ],
    outputHtml: `
      <h3 style="margin-top:0;">Student Marks</h3>
      <table border="1" cellpadding="6" style="border-collapse:separate; border:1px solid #000;">
        <tr><th>Roll No</th><th>Name</th><th>Marks</th></tr>
        <tr><td>101</td><td>Sita Rai</td><td>88</td></tr>
        <tr><td>102</td><td>Ramesh Thapa</td><td>92</td></tr>
      </table>`
  },
  {
    num: 15,
    file: "15_table_span.html",
    title: "Table Cell Merging (colspan & rowspan)",
    concept: "colspan, rowspan, cellpadding, cellspacing",
    tabTitle: "Colspan and Rowspan",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>Colspan and Rowspan</title>",
      "</head>",
      "<body>",
      "    <!-- cellpadding = space inside cells; cellspacing = gap between cells -->",
      '    <table border="1" cellpadding="8" cellspacing="0">',
      "        <tr>",
      '            <!-- colspan="2" merges 2 columns horizontally -->',
      '            <th colspan="2">Class 11 Routine</th>',
      "        </tr>",
      "        <tr>",
      '            <!-- rowspan="2" merges 2 rows vertically -->',
      '            <td rowspan="2">Sunday</td>',
      "            <td>Computer Science</td>",
      "        </tr>",
      "        <tr>",
      "            <td>Mathematics</td>",
      "        </tr>",
      "    </table>",
      "</body>",
      "</html>"
    ],
    outputHtml: `
      <table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse; border:1px solid #000;">
        <tr><th colspan="2" style="border:1px solid #000;">Class 11 Routine</th></tr>
        <tr><td rowspan="2" style="border:1px solid #000;">Sunday</td><td style="border:1px solid #000;">Computer Science</td></tr>
        <tr><td style="border:1px solid #000;">Mathematics</td></tr>
      </table>`
  },
  {
    num: 16,
    file: "16_form_basic.html",
    title: "HTML Form (Inputs, Email, DOB, Gender, State & Hobbies)",
    concept: "<form>, <input> (text, password, email, tel, date, radio, checkbox, submit, reset), <select>",
    tabTitle: "Student Registration Form",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>Student Registration Form</title>",
      "</head>",
      "<body>",
      "    <h3>Student Form</h3>",
      "    <form>",
      '        Username: <input type="text" name="user"><br><br>',
      "",
      '        <!-- type="password" hides typed characters as dots -->',
      '        Password: <input type="password" name="pass"><br><br>',
      "",
      '        <!-- type="email" checks for valid email format (e.g. abc@gmail.com) -->',
      '        Email: <input type="email" name="email" placeholder="student@example.com"><br><br>',
      "",
      '        <!-- type="tel" is used for phone/mobile numbers -->',
      '        Mobile Number: <input type="tel" name="mobile" placeholder="98XXXXXXXX"><br><br>',
      "",
      '        <!-- type="date" displays a calendar date picker -->',
      '        Date of Birth: <input type="date" name="dob"><br><br>',
      "",
      '        <!-- Same "name" lets the user select only ONE gender -->',
      "        Gender:",
      '        <input type="radio" name="gender" value="Male"> Male',
      '        <input type="radio" name="gender" value="Female"> Female',
      '        <input type="radio" name="gender" value="Other"> Other <br><br>',
      "",
      "        <!-- <select> creates a dropdown list for State/Province -->",
      "        State / Province:",
      '        <select name="state">',
      "            <option>Koshi</option>",
      "            <option>Madhesh</option>",
      "            <option>Bagmati</option>",
      "            <option>Gandaki</option>",
      "            <option>Lumbini</option>",
      "            <option>Karnali</option>",
      "            <option>Sudurpashchim</option>",
      "        </select><br><br>",
      "",
      "        <!-- Checkboxes allow selecting MULTIPLE hobbies -->",
      "        Hobbies:",
      '        <input type="checkbox" name="hobby" value="Reading"> Reading',
      '        <input type="checkbox" name="hobby" value="Coding"> Coding',
      '        <input type="checkbox" name="hobby" value="Music"> Music',
      '        <input type="checkbox" name="hobby" value="Sports"> Sports <br><br>',
      "",
      "        <!-- submit sends data; reset clears all fields -->",
      '        <input type="submit" value="Submit">',
      '        <input type="reset" value="Clear">',
      "    </form>",
      "</body>",
      "</html>"
    ],
    outputHtml: `
      <h3 style="margin-top:0;">Student Form</h3>
      <form onsubmit="return false;">
        Username: <input type="text" style="padding:3px;"><br><br>
        Password: <input type="password" value="12345678" style="padding:3px;"><br><br>
        Email: <input type="email" placeholder="student@example.com" style="padding:3px;"><br><br>
        Mobile Number: <input type="tel" placeholder="98XXXXXXXX" style="padding:3px;"><br><br>
        Date of Birth: <input type="date" style="padding:3px;"><br><br>
        Gender:
        <label><input type="radio" name="demo_p16_gender"> Male</label>
        <label><input type="radio" name="demo_p16_gender"> Female</label>
        <label><input type="radio" name="demo_p16_gender"> Other</label><br><br>
        State / Province:
        <select style="padding:2px 6px;">
          <option>Koshi</option>
          <option>Madhesh</option>
          <option>Bagmati</option>
          <option>Gandaki</option>
          <option>Lumbini</option>
          <option>Karnali</option>
          <option>Sudurpashchim</option>
        </select><br><br>
        Hobbies:
        <label><input type="checkbox"> Reading</label>
        <label><input type="checkbox"> Coding</label>
        <label><input type="checkbox"> Music</label>
        <label><input type="checkbox"> Sports</label><br><br>
        <input type="submit" value="Submit" style="padding:4px 12px;">
        <input type="reset" value="Clear" style="padding:4px 12px;">
      </form>`
  },
  {
    num: 17,
    file: "17_form_controls.html",
    title: "Advanced Form Controls",
    concept: "radio, checkbox, <select>, <textarea>",
    tabTitle: "Registration Form",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>Registration Form</title>",
      "</head>",
      "<body>",
      "    <h3>Student Registration</h3>",
      "    <form>",
      '        <!-- Same "name" attribute ensures user can pick ONLY ONE radio button -->',
      "        Gender:",
      '        <input type="radio" name="gender" value="Male"> Male',
      '        <input type="radio" name="gender" value="Female"> Female <br><br>',
      "",
      "        <!-- Checkboxes allow selecting MULTIPLE options -->",
      "        Hobbies:",
      '        <input type="checkbox" value="Reading"> Reading',
      '        <input type="checkbox" value="Coding"> Coding <br><br>',
      "",
      "        <!-- <select> creates a dropdown menu -->",
      "        Faculty:",
      "        <select>",
      "            <option>Science</option>",
      "            <option>Management</option>",
      "        </select><br><br>",
      "",
      "        <!-- <textarea> allows multi-line text input -->",
      "        Address:<br>",
      '        <textarea rows="3" cols="25"></textarea>',
      "    </form>",
      "</body>",
      "</html>"
    ],
    outputHtml: `
      <h3 style="margin-top:0;">Student Registration</h3>
      <form onsubmit="return false;">
        Gender:
        <label><input type="radio" name="demo_gender"> Male</label>
        <label><input type="radio" name="demo_gender"> Female</label><br><br>
        Hobbies:
        <label><input type="checkbox"> Reading</label>
        <label><input type="checkbox"> Coding</label><br><br>
        Faculty:
        <select style="padding:2px 6px;"><option>Science</option><option>Management</option></select><br><br>
        Address:<br>
        <textarea rows="3" cols="25"></textarea>
      </form>`
  },
  {
    num: 18,
    file: "18_html5_multimedia.html",
    title: "HTML5 Audio and Video",
    concept: "<audio>, <video>, <source>, and controls attribute",
    tabTitle: "HTML5 Multimedia",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>HTML5 Multimedia</title>",
      "</head>",
      "<body>",
      "    <h3>Play Audio</h3>",
      '    <!-- "controls" adds Play, Pause, and Volume buttons -->',
      "    <audio controls>",
      '        <source src="anthem.mp3" type="audio/mpeg">',
      "    </audio>",
      "",
      "    <h3>Play Video</h3>",
      '    <video width="320" height="200" controls>',
      '        <source src="intro.mp4" type="video/mp4">',
      "    </video>",
      "</body>",
      "</html>"
    ],
    outputHtml: `
      <h3 style="margin-top:0;">Play Audio</h3>
      <div class="mock-audio">
        <span>▶</span>
        <span>0:00 / 1:45</span>
        <div class="mock-bar"><div class="mock-bar-fill"></div></div>
        <span>🔊</span>
      </div>
      <h3>Play Video</h3>
      <div class="mock-video">
        <div style="padding:8px 12px; font-size:12px; font-weight:700;">intro.mp4 — HTML5 Video Demo</div>
        <svg viewBox="0 0 320 140" style="width:100%; height:130px; display:block;">
          <circle cx="58" cy="34" r="14" fill="#facc15"/>
          <polygon points="0,140 85,55 170,140" fill="#1e293b"/>
          <polygon points="110,140 220,38 320,140" fill="#0f172a"/>
          <circle cx="160" cy="68" r="22" fill="rgba(15,23,42,0.75)"/>
          <polygon points="154,58 172,68 154,78" fill="#ffffff"/>
        </svg>
        <div class="mock-video-controls">
          <span>▶</span>
          <span>0:00 / 0:15</span>
          <div class="mock-bar"><div class="mock-bar-fill"></div></div>
          <span>🔊</span>
        </div>
      </div>`
  },
 {
    num: 19,
    file: "19_advanced_links.html",
    title: "Internal, Same-Page (Bookmark) & External Links",
    concept: '<a> with local files, id + href="#id" (Top/Bottom), and external URLs',
    tabTitle: "Types of HTML Links",
    code: [
      "<!DOCTYPE html>",
      "<html>",
      "<head>",
      "    <title>Types of HTML Links</title>",
      "</head>",
      "<body>",
      '    <!-- id="top" marks the top section of this page -->',
      '    <h2 id="top">Top of the Web Page</h2>',
      "",
      '    <!-- href="#bottom" jumps down to the element with id="bottom" -->',
      '    <p><a href="#bottom">Go to Bottom of Page</a></p>',
      "    <hr>",
      "",
      "    <!-- 1. Linking to your OWN web page in the same folder -->",
      "    <h3>1. Link to Own Web Page</h3>",
      '    <p><a href="01_basic_structure.html">Open Practical 1 (Own Page)</a></p>',
      "",
      "    <!-- 2. Linking to EXTERNAL websites -->",
      "    <h3>2. Link to External Websites</h3>",
      '    <p><a href="https://www.youtube.com/makeeasyy" target="_blank">Open MakeEasy YouTube Channel</a></p>',
      '    <p><a href="https://www.facebook.com/makeeasyyy" target="_blank">Open MakeEasy Facebook Page</a></p>',
      "",
      "    <!-- Extra line breaks to make the page long enough to scroll -->",
      "    <br><br><br><br><br><br><br><br><br><br>",
      "    <p>Scroll down to reach the bottom section...</p>",
      "    <br><br><br><br><br><br><br><br><br><br>",
      "    <hr>",
      "",
      '    <!-- id="bottom" marks the bottom section of this page -->',
      '    <h2 id="bottom">Bottom of the Web Page</h2>',
      "",
      '    <!-- href="#top" jumps back up to the element with id="top" -->',
      '    <p><a href="#top">Go Back to Top</a></p>',
      "</body>",
      "</html>"
    ],
    outputHtml: `
      <div id="p19ScrollBox" style="max-height:220px; overflow-y:auto; border:1px dashed #94a3b8; padding:12px; scroll-behavior:smooth;">
        <h2 style="margin-top:0;">Top of the Web Page</h2>
        <p><a href="javascript:void(0)" onclick="var b=document.getElementById('p19ScrollBox'); b.scrollTop=b.scrollHeight;" style="color:blue; text-decoration:underline;">Go to Bottom of Page ↓</a></p>
        <hr>
        <h3>1. Link to Own Web Page</h3>
        <p><a href="javascript:void(0)" style="color:blue; text-decoration:underline;">Open Practical 1 (Own Page)</a></p>
        <h3>2. Link to External Websites</h3>
        <p><a href="https://www.youtube.com/makeeasyy" target="_blank" style="color:blue; text-decoration:underline;">Open MakeEasy YouTube Channel</a></p>
        <p><a href="https://www.facebook.com/makeeasyyy" target="_blank" style="color:blue; text-decoration:underline;">Open MakeEasy Facebook Page</a></p>
        <p style="margin:55px 0; color:#64748b;">Scroll down to reach the bottom section...</p>
        <hr>
        <h2>Bottom of the Web Page</h2>
        <p style="margin-bottom:0;"><a href="javascript:void(0)" onclick="var b=document.getElementById('p19ScrollBox'); b.scrollTop=0;" style="color:blue; text-decoration:underline;">Go Back to Top ↑</a></p>
      </div>`
  },
  outputHtml: `
      <div id="p19ScrollBox" style="max-height:220px; overflow-y:auto; border:1px dashed #94a3b8; padding:12px; scroll-behavior:smooth;">
        <h2 style="margin-top:0;">Top of the Web Page</h2>
        <p><a href="javascript:void(0)" onclick="var b=document.getElementById('p19ScrollBox'); b.scrollTop=b.scrollHeight;" style="color:blue; text-decoration:underline;">Go to Bottom of Page ↓</a></p>
        <hr>
        <h3>1. Link to Own Web Page</h3>
        <p><a href="javascript:void(0)" style="color:blue; text-decoration:underline;">Open Practical 1 (Own Page)</a></p>
        <h3>2. Link to External Websites</h3>
        <p><a href="javascript:void(0)" style="color:blue; text-decoration:underline;">Open YouTube</a></p>
        <p><a href="javascript:void(0)" style="color:blue; text-decoration:underline;">Open Google</a></p>
        <p style="margin:55px 0; color:#64748b;">Scroll down to reach the bottom section...</p>
        <hr>
        <h2>Bottom of the Web Page</h2>
        <p style="margin-bottom:0;"><a href="javascript:void(0)" onclick="var b=document.getElementById('p19ScrollBox'); b.scrollTop=0;" style="color:blue; text-decoration:underline;">Go Back to Top ↑</a></p>
      </div>`
  }
];

// ===== Syntax Highlighter + Canvas Code Renderer (Uncopyable) =====
function tokenizeHtmlLine(line, state) {
  const tokens = [];
  let i = 0;

  while (i < line.length) {
    if (state.inComment) {
      const end = line.indexOf("-->", i);
      if (end === -1) {
        tokens.push({ text: line.slice(i), color: "#6ee7b7", italic: true });
        return tokens;
      } else {
        tokens.push({ text: line.slice(i, end + 3), color: "#6ee7b7", italic: true });
        state.inComment = false;
        i = end + 3;
      }
      continue;
    }

    if (line.startsWith("<!--", i)) {
      state.inComment = true;
      const end = line.indexOf("-->", i + 4);
      if (end === -1) {
        tokens.push({ text: line.slice(i), color: "#6ee7b7", italic: true });
        return tokens;
      } else {
        tokens.push({ text: line.slice(i, end + 3), color: "#6ee7b7", italic: true });
        state.inComment = false;
        i = end + 3;
      }
      continue;
    }

    if (line.startsWith("<!DOCTYPE", i)) {
      const end = line.indexOf(">", i);
      const chunk = end === -1 ? line.slice(i) : line.slice(i, end + 1);
      tokens.push({ text: chunk, color: "#c084fc", bold: true });
      i += chunk.length;
      continue;
    }

    if (line[i] === "<") {
      const end = line.indexOf(">", i);
      const tagStr = end === -1 ? line.slice(i) : line.slice(i, end + 1);
      // Parse tag name and attributes
      const match = tagStr.match(/^(<\/?[a-zA-Z0-9]+)([\s\S]*?)(>?)$/);
      if (match) {
        tokens.push({ text: match[1], color: "#38bdf8" });
        const attrs = match[2];
        const attrRegex = /(\s+)([a-zA-Z0-9_-]+)(=)("[^"]*")|(\s+)([a-zA-Z0-9_-]+)/g;
        let lastIdx = 0;
        let m;
        while ((m = attrRegex.exec(attrs)) !== null) {
          if (m.index > lastIdx) {
            tokens.push({ text: attrs.slice(lastIdx, m.index), color: "#e2e8f0" });
          }
          if (m[2]) {
            tokens.push({ text: m[1], color: "#e2e8f0" });
            tokens.push({ text: m[2], color: "#fbbf24" });
            tokens.push({ text: m[3], color: "#e2e8f0" });
            tokens.push({ text: m[4], color: "#f472b6" });
          } else {
            tokens.push({ text: m[5], color: "#e2e8f0" });
            tokens.push({ text: m[6], color: "#fbbf24" });
          }
          lastIdx = attrRegex.lastIndex;
        }
        if (lastIdx < attrs.length) {
          tokens.push({ text: attrs.slice(lastIdx), color: "#e2e8f0" });
        }
        if (match[3]) {
          tokens.push({ text: match[3], color: "#38bdf8" });
        }
      } else {
        tokens.push({ text: tagStr, color: "#38bdf8" });
      }
      i += tagStr.length;
      continue;
    }

    // Plain text until next "<"
    const nextTag = line.indexOf("<", i);
    const chunk = nextTag === -1 ? line.slice(i) : line.slice(i, nextTag);
    tokens.push({ text: chunk, color: "#f1f5f9" });
    i += chunk.length;
  }

  return tokens;
}

function renderCodeToCanvas(canvas, lines, largeFont) {
  const dpr = Math.max(window.devicePixelRatio || 1, 2);
  const fontSize = largeFont ? 17 : 14;
  const lineHeight = largeFont ? 27 : 22;
  const padX = 14;
  const padY = 12;
  const fontFamily = 'Consolas, "Courier New", monospace';

  const ctx = canvas.getContext("2d");
  ctx.font = `${fontSize}px ${fontFamily}`;

  let maxWidth = 600;
  lines.forEach((line) => {
    const w = ctx.measureText(line).width + padX * 2 + 12;
    if (w > maxWidth) maxWidth = w;
  });

  const height = padY * 2 + lines.length * lineHeight;
  canvas.style.width = `${Math.ceil(maxWidth)}px`;
  canvas.style.height = `${height}px`;
  canvas.width = Math.ceil(maxWidth * dpr);
  canvas.height = Math.ceil(height * dpr);

  ctx.scale(dpr, dpr);
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(0, 0, maxWidth, height);

  const state = { inComment: false };
  ctx.textBaseline = "top";

  lines.forEach((line, idx) => {
    const tokens = tokenizeHtmlLine(line, state);
    let x = padX;
    const y = padY + idx * lineHeight;

    tokens.forEach((tok) => {
      const style = `${tok.italic ? "italic " : ""}${tok.bold ? "bold " : ""}${fontSize}px ${fontFamily}`;
      ctx.font = style;
      ctx.fillStyle = tok.color;
      ctx.fillText(tok.text, x, y);
      x += ctx.measureText(tok.text).width;
    });
  });
}

// ===== UI Rendering & State =====
let projectorMode = false;
let largeFont = false;
let currentIndex = 0;

const container = document.getElementById("manualContainer");
const jumpSelect = document.getElementById("jumpSelect");
const modeBtn = document.getElementById("modeBtn");
const fontBtn = document.getElementById("fontBtn");
const projectorNav = document.getElementById("projectorNav");
const slideCounter = document.getElementById("slideCounter");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function buildDropdown() {
  jumpSelect.innerHTML = PRACTICALS.map(
    (p, i) => `<option value="${i}">Practical ${p.num}: ${p.title}</option>`
  ).join("");
}

function createCard(p) {
  const card = document.createElement("article");
  card.className = "card";
  card.id = `practical-${p.num}`;

  card.innerHTML = `
    <div class="card-header">
      <div class="badge-row">
        <span class="badge">Practical ${p.num}</span>
        <span class="filename">${p.file}</span>
      </div>
      <h2 class="card-title">${p.title}</h2>
      <div class="concept">New Concept: ${escapeHtml(p.concept)}</div>
    </div>

    <div class="section-label">HTML SOURCE CODE (TYPE THIS YOURSELF)</div>
    <div class="code-canvas-wrap">
      <canvas></canvas>
    </div>

    <div class="section-label output-label">EXPECTED OUTPUT (BROWSER VIEW)</div>
    <div class="browser-frame">
      <div class="browser-top">
        <div class="dots">
          <span class="dot red"></span>
          <span class="dot yellow"></span>
          <span class="dot green"></span>
        </div>
        <div class="browser-tab">${escapeHtml(p.tabTitle)}</div>
      </div>
      <div class="browser-url">file:///C:/Grade11_HTML/${p.file}</div>
      <div class="browser-body">${p.outputHtml}</div>
    </div>
  `;

  const canvas = card.querySelector("canvas");
  renderCodeToCanvas(canvas, p.code, largeFont);
  return card;
}

function renderManual() {
  container.innerHTML = "";

  if (projectorMode) {
    projectorNav.classList.remove("hidden");
    const p = PRACTICALS[currentIndex];
    container.appendChild(createCard(p));
    slideCounter.textContent = `Practical ${p.num} of ${PRACTICALS.length}`;
    jumpSelect.value = String(currentIndex);
  } else {
    projectorNav.classList.add("hidden");
    PRACTICALS.forEach((p) => container.appendChild(createCard(p)));
  }
}

// Practical 9 broken image toggle
window.toggleBrokenImg = function (btn) {
  const normal = document.getElementById("everestNormal");
  const broken = document.getElementById("everestBroken");
  const showingBroken = broken.classList.toggle("hidden") === false;
  normal.classList.toggle("hidden", showingBroken);
  btn.textContent = showingBroken
    ? "Restore Mount Everest Image"
    : "Simulate Broken Image (Show alt text)";
};

// Controls
modeBtn.addEventListener("click", () => {
  projectorMode = !projectorMode;
  modeBtn.textContent = projectorMode ? `All ${PRACTICALS.length} Practicals` : "Projector Mode";
  renderManual();
});

fontBtn.addEventListener("click", () => {
  largeFont = !largeFont;
  document.body.classList.toggle("large-font", largeFont);
  fontBtn.textContent = largeFont ? "Font: Large (Hall)" : "Font: Normal";
  renderManual();
});

jumpSelect.addEventListener("change", (e) => {
  currentIndex = Number(e.target.value);
  if (projectorMode) {
    renderManual();
  } else {
    const el = document.getElementById(`practical-${PRACTICALS[currentIndex].num}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    renderManual();
  }
});

nextBtn.addEventListener("click", () => {
  if (currentIndex < PRACTICALS.length - 1) {
    currentIndex++;
    renderManual();
  }
});

// ===== Copy, Right-Click & Shortcut Protection =====
let toastTimer;
function showCopyToast() {
  const toast = document.getElementById("copyToast");
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

["copy", "cut", "contextmenu", "dragstart", "selectstart"].forEach((evt) => {
  document.addEventListener(evt, (e) => {
    // Allow typing/interacting inside Practical 16 & 17 demo form inputs
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    e.preventDefault();
    if (evt === "copy" || evt === "cut" || evt === "contextmenu") showCopyToast();
  });
});

document.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();

  // Arrow keys for Projector Mode
  if (projectorMode && e.key === "ArrowRight" && currentIndex < PRACTICALS.length - 1) {
    currentIndex++;
    renderManual();
    return;
  }
  if (projectorMode && e.key === "ArrowLeft" && currentIndex > 0) {
    currentIndex--;
    renderManual();
    return;
  }

  // Block Copy, Select All, View Source, Save, Print, DevTools
  const blockedCtrl = (e.ctrlKey || e.metaKey) && ["c", "x", "a", "u", "s", "p"].includes(key);
  const blockedDevTools =
    e.key === "F12" ||
    ((e.ctrlKey || e.metaKey) && e.shiftKey && ["i", "j", "c"].includes(key));

  if (blockedCtrl || blockedDevTools) {
    e.preventDefault();
    showCopyToast();
  }
});

// Initialize
buildDropdown();
renderManual();
