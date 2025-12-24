// গ্রাম ও পোস্ট অফিস ম্যাপ
const villagePostMap = {
    "বারাকপুর": "জি.বারাকপুর-৯২২৩",
    "মল্লিকপুর": "জি.বারাকপুর-৯২২৩",
    "লাখোহাটি": "জি.বারাকপুর-৯২২৩",
    "কামারগাতী": "কোলাপাটগাতী-৯২২০",
    "ঘোষগাতী": "জি.বারাকপুর-৯২২৩",
    "নন্দনপ্রতাপ": "জি.বারাকপুর-৯২২৩",
    "বোয়ালিয়ারচর": "আড়ুয়া-৯২২০",
    "লক্ষ্মীকাটি": "আড়ুয়া-৯২২০",
    "আড়ুয়া": "আড়ুয়া-৯২২০",
    "পশ্চিম আমবাড়িয়া": "আড়ুয়া-৯২২০",
    "রাধামাধবপুর": "আড়ুয়া-৯২২০",
    
};

function setPostOffice(){
    let village = document.getElementById("village").value;
    document.getElementById("post").value = villagePostMap[village] || "";
}

function submitData(){
    p_name.innerText = morol.value;
    p_father.innerText = father.value;
    p_mother.innerText = mother.value;
    p_mobile.innerText = mobile.value;
    p_nid.innerText = nid.value;
    p_village.innerText = village.value;
    p_post.innerText = post.value;
    p_ward.innerText = ward.value;
    p_bdris.innerText = bdris.value;

    preview.style.display = "block";
}
