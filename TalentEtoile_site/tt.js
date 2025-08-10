// Affiche le formulaire Mobile Money lors du vote
function vote(artiste) {
    // Crée le formulaire dynamiquement
    let form = document.createElement('div');
    form.className = 'mobile-money-form';
    form.innerHTML = `
        <div class="mm-overlay"></div>
        <div class="mm-content">
            <h3>Paiement Mobile Money pour voter : ${artiste}</h3>
            <label>Numéro Mobile Money :</label><br>
            <input type="tel" id="mm-number" placeholder="Ex: 06xxxxxxxx" required><br>
            <label>Montant (FCFA) :</label><br>
            <input type="number" id="mm-amount" value="500" min="200" required><br>
            <button id="mm-pay">Payer et voter</button>
            <button id="mm-cancel">Annuler</button>
        </div>
    `;
    document.body.appendChild(form);

    // Annuler
    form.querySelector('#mm-cancel').onclick = function() {
        document.body.removeChild(form);
    };
    // Paiement simulé
    form.querySelector('#mm-pay').onclick = function() {
        let number = form.querySelector('#mm-number').value;
        let amount = form.querySelector('#mm-amount').value;
        if (!number || !amount) {
            alert('Veuillez remplir tous les champs.');
            return;
        }
        alert('Paiement Mobile Money envoyé! Merci pour votre vote.');
        document.body.removeChild(form);
        // Ici, tu peux intégrer l'API Mobile Money réelle
    };
}


function vote(artiste) {
    let form = document.createElement('div');
    form.className = 'mobile-money-form';
    form.innerHTML = `
        <div class="mm-overlay"></div>
        <div class="mm-content">
            <h3>Paiement MTN Mobile Money pour voter : ${artiste}</h3>
            <label>Numéro MTN MoMo :</label><br>
            <input type="tel" id="mtn-number" placeholder="Ex: 06xxxxxx" required><br>
            <label>Montant (FCFA) :</label><br>
            <input type="number" id="mtn-amount" value="500" min="200" required><br>
            <button id="mtn-pay">Payer avec MTN MoMo</button>
            <button id="mtn-cancel">Annuler</button>
        </div>
    `;
    document.body.appendChild(form);

    form.querySelector('#mtn-cancel').onclick = function() {
        document.body.removeChild(form);
    };
    form.querySelector('#mtn-pay').onclick = function() {
        let number = form.querySelector('#mtn-number').value;
        let amount = form.querySelector('#mtn-amount').value;
        if (!number || !amount) {
            alert('Veuillez remplir tous les champs.');
            return;
        }
        // Envoi AJAX vers le backend PHP
        fetch('payment.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `number=${encodeURIComponent(number)}&amount=${encodeURIComponent(amount)}&artiste=${encodeURIComponent(artiste)}`
        })
        .then(response => response.json())
        .then(data => {
            alert(data.message);
            document.body.removeChild(form);
        })
        .catch(() => {
            alert('Erreur lors du paiement.');
            document.body.removeChild(form);
        });
    };
}

// ...existing code...
function vote(artiste) {
    let form = document.createElement('div');
    form.className = 'mobile-money-form';
    form.innerHTML = `
        <div class="mm-overlay"></div>
        <div class="mm-content">
            <h3>Paiement MTN Mobile Money pour voter : ${artiste}</h3>
            <label>Numéro MTN MoMo :</label><br>
            <input type="tel" id="mtn-number" placeholder="Ex: 06xxxxxx" required><br>
            <label>Nombre de voix :</label><br>
            <div style="display:flex;align-items:center;justify-content:center;gap:10px;">
                <button type="button" id="vote-5">5 voix</button>
                <button type="button" id="vote-10">10 voix</button>
            </div>
            <label>Montant (FCFA) :</label><br>
            <input type="number" id="mtn-amount" value="200" readonly required><br>
            <input type="hidden" id="vote-count" value="5">
            <button id="mtn-pay">Payer avec MTN MoMo</button>
            <button id="mtn-cancel">Annuler</button>
        </div>
    `;
    document.body.appendChild(form);

    const voteCountInput = form.querySelector('#vote-count');
    const amountInput = form.querySelector('#mtn-amount');
    form.querySelector('#vote-5').onclick = function() {
        voteCountInput.value = 5;
        amountInput.value = 200;
    };
    form.querySelector('#vote-10').onclick = function() {
        voteCountInput.value = 10;
        amountInput.value = 500;
    };

    form.querySelector('#mtn-cancel').onclick = function() {
        document.body.removeChild(form);
    };
    form.querySelector('#mtn-pay').onclick = function() {
        let number = form.querySelector('#mtn-number').value;
        let amount = amountInput.value;
        let votes = voteCountInput.value;
        if (!number || !amount) {
            alert('Veuillez remplir tous les champs.');
            return;
        }
        fetch('payment.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `number=${encodeURIComponent(number)}&amount=${encodeURIComponent(amount)}&artiste=${encodeURIComponent(artiste)}&votes=${encodeURIComponent(votes)}`
        })
        .then(response => response.json())
        .then(data => {
            alert(data.message);
            document.body.removeChild(form);
        })
        .catch(() => {
            alert('Erreur lors du paiement.');
            document.body.removeChild(form);
        });
    };
}
// ...existing code...