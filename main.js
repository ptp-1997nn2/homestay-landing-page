function copyPhone(phone) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(phone).then(showToast);
    } else {
        const textArea = document.createElement("textarea");
        textArea.value = phone;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            showToast();
        } catch (error) {
            console.error('Copy failed', error);
        }
        textArea.remove();
    }
}

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}
