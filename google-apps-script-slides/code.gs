/**
 * Google Apps Script - Web App สไลด์นำเสนอ "ซอฟต์แวร์ระบบ" ชั้น ม.2
 * ใช้ Google Sheets เป็นฐานข้อมูล
 */

// ฟังก์ชันหลักสำหรับแสดงหน้า Web App
function doGet() {
  return HtmlService.createTemplateFromFile('index')
    .evaluate()
    .setTitle('สไลด์นำเสนอ - ซอฟต์แวร์ระบบ')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// ฟังก์ชันสำหรับ include ไฟล์ HTML/CSS/JS
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

// ฟังก์ชันดึงข้อมูลสไลด์จาก Google Sheets
function getSlidesData() {
  try {
    // ถ้ามี Spreadsheet ID ให้ใส่ที่นี่
    // var spreadsheetId = 'YOUR_SPREADSHEET_ID';
    // var sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName('Slides');

    // สำหรับตอนนี้ใช้ข้อมูลจากโค้ดโดยตรง
    // คุณสามารถแก้ไขให้ดึงจาก Google Sheets ได้ภายหลัง

    var slidesData = [
      {
        id: 1,
        title: 'ซอฟต์แวร์ระบบ',
        subtitle: 'System Software',
        content: 'วิชาคอมพิวเตอร์ ชั้นมัธยมศึกษาปีที่ 2',
        type: 'title',
        image: '',
        bgColor: '#4A90E2'
      },
      {
        id: 2,
        title: 'ซอฟต์แวร์ระบบคือะไร?',
        subtitle: 'ความหมาย',
        content: '<ul><li>ซอฟต์แวร์ระบบ (System Software) คือ โปรแกรมที่ทำหน้าที่ควบคุมการทำงานของฮาร์ดแวร์และอำนวยความสะดวกในการใช้งานคอมพิวเตอร์</li><li>เป็นตัวกลางระหว่างผู้ใช้และฮาร์ดแวร์</li><li>ช่วยให้ซอฟต์แวร์ประยุกต์สามารถทำงานได้</li><li>จัดการทรัพยากรของระบบ เช่น CPU, RAM, HDD</li></ul>',
        type: 'content',
        image: '',
        bgColor: '#FFFFFF'
      },
      {
        id: 3,
        title: 'ประเภทของซอฟต์แวร์ระบบ',
        subtitle: 'Types of System Software',
        content: '<ol><li><strong>ระบบปฏิบัติการ (Operating System)</strong><br>- ควบคุมการทำงานของฮาร์ดแวร์และซอฟต์แวร์<br>- ตัวอย่าง: Windows, macOS, Linux, Android, iOS</li><li><strong>โปรแกรมควบคุมอุปกรณ์ (Device Drivers)</strong><br>- เชื่อมต่อฮาร์ดแวร์กับระบบปฏิบัติการ<br>- ตัวอย่าง: Driver เครื่องพิมพ์, Driver การ์ดจอ</li><li><strong>โปรแกรมอรรถประโยชน์ (Utility Programs)</strong><br>- ช่วยจัดการและบำรุงรักษาระบบ<br>- ตัวอย่าง: Antivirus, Disk Cleanup, Backup</li></ol>',
        type: 'content',
        image: '',
        bgColor: '#FFFFFF'
      },
      {
        id: 4,
        title: 'ระบบปฏิบัติการ (Operating System)',
        subtitle: 'OS - หัวใจสำคัญของคอมพิวเตอร์',
        content: '<div class="highlight-box"><h3>หน้าที่หลักของระบบปฏิบัติการ:</h3><ul><li>🖥️ <strong>จัดการฮาร์ดแวร์</strong> - ควบคุม CPU, RAM, อุปกรณ์ต่าง ๆ</li><li>📁 <strong>จัดการไฟล์</strong> - สร้าง ลบ ย้าย คัดลอกไฟล์และโฟลเดอร์</li><li>⚙️ <strong>บริหารโปรแกรม</strong> - เปิด ปิด และจัดสรรทรัพยากรให้โปรแกรม</li><li>👤 <strong>จัดการผู้ใช้</strong> - สร้างบัญชี กำหนดสิทธิ์การใช้งาน</li><li>🔒 <strong>รักษาความปลอดภัย</strong> - ป้องกันไวรัสและการเข้าถึงโดยไม่ได้รับอนุญาต</li><li>🖱️ <strong>User Interface</strong> - ส่วนติดต่อผู้ใช้ (GUI, CLI)</li></ul></div>',
        type: 'content',
        image: '',
        bgColor: '#F0F8FF'
      },
      {
        id: 5,
        title: 'ระบบปฏิบัติการยอดนิยม',
        subtitle: 'Popular Operating Systems',
        content: '<div class="os-grid"><div class="os-card"><h3>💻 Windows</h3><p>- ใช้งานง่าย มีโปรแกรมมากมาย<br>- เหมาะสำหรับงานทั่วไป เล่นเกม<br>- ตัวอย่าง: Windows 10, Windows 11</p></div><div class="os-card"><h3>🍎 macOS</h3><p>- ระบบปฏิบัติการของ Apple<br>- ออกแบบสวยงาม ใช้งานลื่นไหล<br>- เหมาะสำหรับงานสร้างสรรค์</p></div><div class="os-card"><h3>🐧 Linux</h3><p>- โอเพนซอร์ส ใช้ฟรี<br>- ปลอดภัย ปรับแต่งได้<br>- เหมาะสำหรับนักพัฒนา เซิร์ฟเวอร์</p></div><div class="os-card"><h3>📱 Mobile OS</h3><p>- Android (Google)<br>- iOS (Apple)<br>- เหมาะสำหรับสมาร์ทโฟนและแท็บเล็ต</p></div></div>',
        type: 'content',
        image: '',
        bgColor: '#FFFFFF'
      },
      {
        id: 6,
        title: 'โปรแกรมควบคุมอุปกรณ์',
        subtitle: 'Device Drivers',
        content: '<div class="content-split"><div class="left-content"><h3>ความหมาย:</h3><p>โปรแกรมที่ทำหน้าที่เป็นตัวกลางระหว่างฮาร์ดแวร์กับระบบปฏิบัติการ ช่วยให้ระบบปฏิบัติการสามารถสั่งงานและควบคุมอุปกรณ์ต่าง ๆ ได้</p></div><div class="right-content"><h3>ตัวอย่าง Device Drivers:</h3><ul><li>🖨️ Driver เครื่องพิมพ์ (Printer Driver)</li><li>🎮 Driver การ์ดจอ (Graphics Driver)</li><li>🔊 Driver การ์ดเสียง (Audio Driver)</li><li>🖱️ Driver เมาส์และคีย์บอร์ด</li><li>📶 Driver WiFi/Network</li><li>🎥 Driver เว็บแคม</li></ul></div></div>',
        type: 'content',
        image: '',
        bgColor: '#FFF9E6'
      },
      {
        id: 7,
        title: 'โปรแกรมอรรถประโยชน์',
        subtitle: 'Utility Programs',
        content: '<h3>โปรแกรมที่ช่วยจัดการและดูแลระบบคอมพิวเตอร์:</h3><div class="utility-list"><div class="utility-item"><h4>🛡️ Antivirus/Anti-malware</h4><p>ป้องกันและกำจัดไวรัส มัลแวร์<br>ตัวอย่าง: Windows Defender, Norton, Kaspersky</p></div><div class="utility-item"><h4>🧹 Disk Cleanup</h4><p>ทำความสะอาดไฟล์ขยะ เพิ่มพื้นที่ว่าง<br>ตัวอย่าง: CCleaner, Disk Cleanup</p></div><div class="utility-item"><h4>💾 Backup Software</h4><p>สำรองข้อมูลสำคัญ<br>ตัวอย่าง: Windows Backup, Time Machine</p></div><div class="utility-item"><h4>🗜️ File Compression</h4><p>บีบอัดไฟล์ลดขนาด<br>ตัวอย่าง: WinRAR, 7-Zip, WinZip</p></div><div class="utility-item"><h4>🔧 Disk Defragmenter</h4><p>จัดเรียงข้อมูลบนฮาร์ดดิสก์<br>เพิ่มประสิทธิภาพการทำงาน</p></div><div class="utility-item"><h4>🔑 System Monitor</h4><p>ตรวจสอบสถานะระบบ CPU RAM<br>ตัวอย่าง: Task Manager, Activity Monitor</p></div></div>',
        type: 'content',
        image: '',
        bgColor: '#FFFFFF'
      },
      {
        id: 8,
        title: 'ความแตกต่าง',
        subtitle: 'ซอฟต์แวร์ระบบ vs ซอฟต์แวร์ประยุกต์',
        content: '<table class="comparison-table"><thead><tr><th>หัวข้อ</th><th>ซอฟต์แวร์ระบบ<br>(System Software)</th><th>ซอฟต์แวร์ประยุกต์<br>(Application Software)</th></tr></thead><tbody><tr><td><strong>วัตถุประสงค์</strong></td><td>ควบคุมและจัดการฮาร์ดแวร์</td><td>ทำงานตามความต้องการของผู้ใช้</td></tr><tr><td><strong>การทำงาน</strong></td><td>ทำงานในพื้นหลัง (Background)</td><td>ทำงานเมื่อผู้ใช้เปิด</td></tr><tr><td><strong>ความจำเป็น</strong></td><td>จำเป็นต้องมี ไม่งั้นคอมฯไม่ทำงาน</td><td>ไม่จำเป็น ติดตั้งตามความต้องการ</td></tr><tr><td><strong>ตัวอย่าง</strong></td><td>Windows, Linux, Device Drivers</td><td>Microsoft Word, Chrome, Photoshop</td></tr><tr><td><strong>ผู้ใช้งาน</strong></td><td>ทำงานโดยอัตโนมัติ</td><td>ต้องมีผู้ใช้สั่งงาน</td></tr><tr><td><strong>ขนาดไฟล์</strong></td><td>ขนาดใหญ่ ซับซ้อน</td><td>ขนาดแล้วแต่โปรแกรม</td></tr></tbody></table>',
        type: 'content',
        image: '',
        bgColor: '#F5F5F5'
      },
      {
        id: 9,
        title: 'ความสำคัญของซอฟต์แวร์ระบบ',
        subtitle: 'Why System Software Matters?',
        content: '<div class="importance-section"><div class="importance-card"><div class="icon">🎯</div><h3>หัวใจของคอมพิวเตอร์</h3><p>ถ้าไม่มีซอฟต์แวร์ระบบ คอมพิวเตอร์จะเป็นเพียงกล่องเหล็กที่ไม่สามารถทำงานได้</p></div><div class="importance-card"><div class="icon">🌉</div><h3>สะพานเชื่อมต่อ</h3><p>เป็นตัวกลางระหว่างผู้ใช้ ซอฟต์แวร์ประยุกต์ และฮาร์ดแวร์</p></div><div class="importance-card"><div class="icon">⚡</div><h3>เพิ่มประสิทธิภาพ</h3><p>จัดการทรัพยากร ทำให้คอมพิวเตอร์ทำงานได้อย่างมีประสิทธิภาพ</p></div><div class="importance-card"><div class="icon">🔐</div><h3>รักษาความปลอดภัย</h3><p>ป้องกันข้อมูลและระบบจากภัยคุกคามต่าง ๆ</p></div><div class="importance-card"><div class="icon">👨‍💻</div><h3>ง่ายต่อการใช้งาน</h3><p>มี User Interface ทำให้ผู้ใช้สามารถใช้งานได้โดยไม่ต้องเข้าใจเทคนิคลึก ๆ</p></div></div>',
        type: 'content',
        image: '',
        bgColor: '#E8F5E9'
      },
      {
        id: 10,
        title: 'สรุป',
        subtitle: 'Summary',
        content: '<div class="summary-box"><h3>สิ่งที่เราได้เรียนรู้วันนี้:</h3><ul class="summary-list"><li>✅ ซอฟต์แวร์ระบบคือโปรแกรมที่ควบคุมฮาร์ดแวร์และจัดการทรัพยากรของระบบ</li><li>✅ ประเภทของซอฟต์แวร์ระบบ: ระบบปฏิบัติการ, โปรแกรมควบคุมอุปกรณ์, โปรแกรมอรรถประโยชน์</li><li>✅ ระบบปฏิบัติการเป็นซอฟต์แวร์ระบบที่สำคัญที่สุด เช่น Windows, macOS, Linux</li><li>✅ Device Drivers ช่วยให้ฮาร์ดแวร์สื่อสารกับระบบปฏิบัติการได้</li><li>✅ Utility Programs ช่วยดูแลและบำรุงรักษาระบบคอมพิวเตอร์</li><li>✅ ซอฟต์แวร์ระบบแตกต่างจากซอฟต์แวร์ประยุกต์ในหลายด้าน</li><li>✅ ซอฟต์แวร์ระบบมีความสำคัญต่อการทำงานของคอมพิวเตอร์</li></ul></div>',
        type: 'content',
        image: '',
        bgColor: '#FFF3E0'
      },
      {
        id: 11,
        title: 'ขอบคุณ',
        subtitle: 'Thank You',
        content: '<div class="thank-you-content"><h2>🎓 จบการนำเสนอ</h2><p class="thank-you-text">หวังว่าทุกคนจะเข้าใจเรื่อง<br><strong>ซอฟต์แวร์ระบบ</strong><br>มากขึ้น</p><p class="questions">มีคำถามหรือข้อสงสัยไหมครับ/ค่ะ? 🙋</p></div>',
        type: 'title',
        image: '',
        bgColor: '#4A90E2'
      }
    ];

    return slidesData;

  } catch (error) {
    Logger.log('Error getting slides data: ' + error.toString());
    return [];
  }
}

// ฟังก์ชันบันทึกข้อมูลสไลด์ลง Google Sheets (ตัวอย่าง)
function saveSlidesDataToSheet() {
  try {
    // สร้าง Spreadsheet ใหม่หรือเปิดที่มีอยู่
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Slides') || ss.insertSheet('Slides');

    // ล้างข้อมูลเดิม
    sheet.clear();

    // เพิ่มหัวตาราง
    sheet.appendRow(['ID', 'Title', 'Subtitle', 'Content', 'Type', 'Image', 'BgColor']);

    // เพิ่มข้อมูล
    var data = getSlidesData();
    data.forEach(function(slide) {
      sheet.appendRow([
        slide.id,
        slide.title,
        slide.subtitle,
        slide.content,
        slide.type,
        slide.image,
        slide.bgColor
      ]);
    });

    Logger.log('Slides data saved to sheet successfully!');

  } catch (error) {
    Logger.log('Error saving slides data: ' + error.toString());
  }
}

// ฟังก์ชันอ่านข้อมูลจาก Google Sheets (สำหรับใช้แทน getSlidesData())
function getSlidesDataFromSheet() {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Slides');

    if (!sheet) {
      Logger.log('Sheet "Slides" not found');
      return getSlidesData(); // fallback to default data
    }

    var data = sheet.getDataRange().getValues();
    var slidesData = [];

    // เริ่มจากแถวที่ 2 (ข้าม header)
    for (var i = 1; i < data.length; i++) {
      slidesData.push({
        id: data[i][0],
        title: data[i][1],
        subtitle: data[i][2],
        content: data[i][3],
        type: data[i][4],
        image: data[i][5],
        bgColor: data[i][6]
      });
    }

    return slidesData;

  } catch (error) {
    Logger.log('Error reading from sheet: ' + error.toString());
    return getSlidesData(); // fallback to default data
  }
}
