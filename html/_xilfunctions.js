function insertFooter() {
  var fileName = location.pathname.substring(location.pathname.lastIndexOf("/") + 1);
  fileName = fileName.substring(0,fileName.lastIndexOf("."));
  var footerText="<div><span style=padding-left:6pt>AM012 (v1.6) August 24, 2026&nbsp;&nbsp;&#169; Copyright 2020-2026 Advanced Micro Devices, Inc. All rights reserved.</span><span style=float:right;text-align:right;padding-right:4pt><a href=https://www.xilinx.com/about/feedback/document-feedback.html?docType=User_Guides&docId=AM012&Title=Versal%20Adaptive%20SoC%20Register%20Reference&releaseVersion=1.6&docPage=" + fileName + " target=_blank><img src=feedback_icon_true_size_e.png height=23px width=87px border=0></a></span></div>";
  document.getElementById("foot").innerHTML=footerText;
}
window.onload=insertFooter;

function gotoTopic(thisTopic) {
  if (window.top != window.self) {
    window.self.location.href = thisTopic;
  } else {
    window.top.location.href="./am012-versal-register-reference.html#" + thisTopic;
  }
  return false;
}
