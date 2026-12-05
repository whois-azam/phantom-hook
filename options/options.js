(function () {
  'use strict';

  var storage = (typeof browser !== 'undefined' && browser.storage && browser.storage.local)
    ? browser.storage.local
    : chrome.storage.local;

  var form = document.getElementById('apiKeysForm');
  var openrouterInput = document.getElementById('openrouterKey');
  var virustotalInput = document.getElementById('virustotalKey');
  var backendUrlInput = document.getElementById('backendUrl');
  var skipBtn = document.getElementById('skipBtn');
  var clearBtn = document.getElementById('clearBtn');
  var statusEl = document.getElementById('statusMessage');

  function showStatus(text, type) {
    statusEl.textContent = text;
    statusEl.className = 'status-message ' + (type || 'info');
  }

  // Load any previously saved keys so the user can edit them later.
  storage.get(['openrouter_api_key', 'virustotal_api_key', 'backend_url'], function (data) {
    if (data.openrouter_api_key) openrouterInput.value = data.openrouter_api_key;
    if (data.virustotal_api_key) virustotalInput.value = data.virustotal_api_key;
    if (data.backend_url) backendUrlInput.value = data.backend_url;
  });

  // Toggle password visibility for key fields.
  var toggles = document.querySelectorAll('.btn-toggle');
  for (var i = 0; i < toggles.length; i++) {
    toggles[i].addEventListener('click', function () {
      var targetId = this.getAttribute('data-target');
      var input = document.getElementById(targetId);
      if (!input) return;
      if (input.type === 'password') {
        input.type = 'text';
        this.textContent = 'Hide';
      } else {
        input.type = 'password';
        this.textContent = 'Show';
      }
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var openrouterKey = openrouterInput.value.trim();
    var virustotalKey = virustotalInput.value.trim();
    var backendUrl = backendUrlInput.value.trim();

    storage.set({
      openrouter_api_key: openrouterKey,
      virustotal_api_key: virustotalKey,
      backend_url: backendUrl,
      setup_completed: true
    }, function () {
      showStatus('Saved locally in extension storage.', 'success');
    });
  });

  // Allow skipping setup completely while keeping defaults active.
  skipBtn.addEventListener('click', function () {
    storage.set({ setup_completed: true }, function () {
      showStatus('Skipped. Using default backend configuration.', 'info');
      setTimeout(function () {
        window.close();
      }, 450);
    });
  });

  clearBtn.addEventListener('click', function () {
    openrouterInput.value = '';
    virustotalInput.value = '';
    backendUrlInput.value = '';
    storage.remove(['openrouter_api_key', 'virustotal_api_key', 'backend_url'], function () {
      showStatus('Cleared saved keys. Using defaults.', 'info');
    });
  });
})();
