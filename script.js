
function startBooking(name, category) {
    localStorage.setItem('active_name', name);
    localStorage.setItem('active_cat', category);
    localStorage.setItem('active_total', 0); 
    window.location.href = "booking.html";
}


function selectSeat(el, price) {
    el.classList.toggle('selected');
    let total = parseInt(localStorage.getItem('active_total')) || 0;
    total = el.classList.contains('selected') ? total + price : total - price;
    localStorage.setItem('active_total', total);
    const display = document.getElementById('display-total');
    if(display) display.innerText = total;
}


function addFood(item, price) {
    let total = parseInt(localStorage.getItem('active_total')) || 0;
    total += price;
    localStorage.setItem('active_total', total);
    
    const toast = document.createElement('div');
    toast.className = 'food-toast';
    toast.innerHTML = `<div class="toast-tick">✓</div><span>${item} added!</span>`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = '0.5s';
        setTimeout(() => toast.remove(), 500);
    }, 2000);
}


function confirmPayment() {
    const overlay = document.getElementById('pay-overlay');
    if(overlay) overlay.style.display = 'flex';

    const finalName = localStorage.getItem('active_name');
    const finalCat = localStorage.getItem('active_cat');
    const finalAmt = localStorage.getItem('active_total');

    let history = JSON.parse(localStorage.getItem('nex_booking_history')) || [];
    history.push({
        name: finalName,
        category: finalCat,
        amount: finalAmt,
        date: new Date().toLocaleString()
    });
    localStorage.setItem('nex_booking_history', JSON.stringify(history));

    setTimeout(() => {
        window.location.href = "profile.html";
    }, 2500);
}


function executeDownload() {
    document.getElementById('download-overlay').style.display = 'flex';
    setTimeout(() => {
        document.getElementById('download-overlay').style.display = 'none';
        document.getElementById('ticket-modal').style.display = 'none';
    }, 2500);
}

let currentPin = "";


function adminAccess() {
    const gate = document.getElementById('admin-gate');
    gate.style.display = 'flex';
    currentPin = ""; 
    updatePinDots();
    document.getElementById('admin-pin-hidden').focus();
}


document.addEventListener('input', (e) => {
    if (document.activeElement.id === 'admin-pin-hidden') {
        currentPin = e.target.value;
        updatePinDots();
        
        
        if (currentPin.length === 4) {
            setTimeout(checkAdminPin, 300);
        }
    }
});

function updatePinDots() {
    const dots = document.querySelectorAll('.pin-dot');
    dots.forEach((dot, index) => {
        if (index < currentPin.length) {
            dot.style.background = "var(--primary)";
            dot.style.boxShadow = "0 0 10px var(--primary)";
        } else {
            dot.style.background = "transparent";
            dot.style.boxShadow = "none";
        }
    });
}


function checkAdminPin() {
    const secret = "1234"; 
    if (currentPin === secret) {
        window.location.href = "admin.html";
    } else {
        alert("INVALID PIN - ACCESS DENIED");
        currentPin = "";
        document.getElementById('admin-pin-hidden').value = "";
        updatePinDots();
    }
}

function closeAdminGate() {
    document.getElementById('admin-gate').style.display = 'none';
}
