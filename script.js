// Copy Prompt Function
function copyPrompt(promptNumber) {
    const promptCard = document.querySelector(`[data-prompt="${promptNumber}"] .prompt-text`);
    const promptText = promptCard.textContent;
    
    navigator.clipboard.writeText(promptText).then(function() {
        const btn = event.target.closest('.copy-btn');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        btn.style.background = 'linear-gradient(135deg, #48bb78, #38a169)';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = 'linear-gradient(135deg, #667eea, #764ba2)';
        }, 2000);
    }).catch(function(err) {
        console.error('Gagal copy: ', err);