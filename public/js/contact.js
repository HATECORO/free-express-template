// 联系页面功能
export default class Contact {
  constructor() {
    this.init();
  }

  init() {
    const form = document.getElementById('contactForm');
    if (form) {
      form.addEventListener('submit', (e) => this.handleSubmit(e));
    }
  }

  handleSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      brand: formData.get('brand'),
      message: formData.get('message')
    };

    // Add actual form submission logic here
    console.log('Contact form submitted:', data);
    
    // Show success message
    this.showSuccess();
    
    // Reset form
    form.reset();
  }

  showSuccess() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const successMsg = document.createElement('div');
    successMsg.className = 'contact-success-message';
    successMsg.innerHTML = `
      <div style="padding: 16px; background: #10b981; color: white; border-radius: 8px; margin-top: 16px; text-align: center;">
        Message sent successfully! We will contact you soon.
      </div>
    `;
    
    form.appendChild(successMsg);
    
    setTimeout(() => {
      successMsg.remove();
    }, 5000);
  }
}

