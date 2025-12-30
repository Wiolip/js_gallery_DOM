var t=document.getElementById("largeImg");document.getElementById("thumbs").addEventListener("click",function(e){e.preventDefault();var a=null;"IMG"===e.target.tagName?a=e.target.closest("a"):"A"===e.target.tagName&&(a=e.target),a&&(t.src=a.href,t.alt=a.title)});
//# sourceMappingURL=index.1a4cc0ae.js.map
