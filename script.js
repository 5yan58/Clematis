// 简单的平滑滚动效果
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// 语录轮播功能
const quotes = document.querySelectorAll('.quote');
const prevBtn = document.getElementById('prev-quote');
const nextBtn = document.getElementById('next-quote');
let currentQuote = 0;

function showQuote(index) {
    quotes.forEach(quote => quote.classList.remove('active'));
    quotes[index].classList.add('active');
}

// 初始化显示第一个语录
showQuote(currentQuote);

prevBtn.addEventListener('click', () => {
    currentQuote = (currentQuote - 1 + quotes.length) % quotes.length;
    showQuote(currentQuote);
});

nextBtn.addEventListener('click', () => {
    currentQuote = (currentQuote + 1) % quotes.length;
    showQuote(currentQuote);
});

// 自动轮播
let quoteInterval = setInterval(() => {
    currentQuote = (currentQuote + 1) % quotes.length;
    showQuote(currentQuote);
}, 5000);

// 鼠标悬停时暂停自动轮播
const quotesContainer = document.querySelector('.quotes');
quotesContainer.addEventListener('mouseenter', () => {
    clearInterval(quoteInterval);
});

quotesContainer.addEventListener('mouseleave', () => {
    quoteInterval = setInterval(() => {
        currentQuote = (currentQuote + 1) % quotes.length;
        showQuote(currentQuote);
    }, 5000);
});

// 表单提交处理
document.getElementById('message-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const message = document.getElementById('message').value;
    
    if (name.trim() === '' || message.trim() === '') {
        alert('请填写完整的昵称和留言！');
        return;
    }
    
    // 创建提交成功的提示
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            text-align: center;
            z-index: 1001;
            animation: fadeIn 0.5s ease-out;
        ">
            <i class="fas fa-check-circle" style="font-size: 3rem; color: #5a3d8a; margin-bottom: 15px;"></i>
            <h3 style="color: #5a3d8a; margin-bottom: 10px;">留言已提交！</h3>
            <p>谢谢你对查理苏的喜爱~</p>
            <p style="font-size: 0.9rem; color: #888; margin-top: 10px;">"未婚妻，你的心意我收到了。"</p>
            <button id="close-message" style="
                background: linear-gradient(to right, #b19cd9, #ff6b9d);
                color: white;
                border: none;
                padding: 10px 25px;
                border-radius: 30px;
                cursor: pointer;
                margin-top: 20px;
                transition: all 0.3s;
            ">确定</button>
        </div>
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            z-index: 1000;
        "></div>
    `;
    
    document.body.appendChild(successMessage);
    
    // 添加关闭提示的功能
    document.getElementById('close-message').addEventListener('click', function() {
        successMessage.remove();
    });
    
    // 3秒后自动关闭提示
    setTimeout(() => {
        if (document.body.contains(successMessage)) {
            successMessage.remove();
        }
    }, 3000);
    
    this.reset();
});

// 添加滚动效果
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.hero');
    
    parallaxElements.forEach(function(el) {
        const speed = 0.5;
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
    
    // 添加滚动到顶部按钮
    const scrollTopBtn = document.getElementById('scroll-top');
    if (scrollTopBtn) {
        if (scrolled > 500) {
            scrollTopBtn.style.opacity = '1';
            scrollTopBtn.style.visibility = 'visible';
        } else {
            scrollTopBtn.style.opacity = '0';
            scrollTopBtn.style.visibility = 'hidden';
        }
    }
});

// 创建返回顶部按钮
const scrollTopBtn = document.createElement('button');
scrollTopBtn.id = 'scroll-top';
scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(to right, #b19cd9, #ff6b9d);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 1.2rem;
    box-shadow: 0 4px 15px rgba(177, 156, 217, 0.4);
    transition: all 0.3s;
    opacity: 0;
    visibility: hidden;
    z-index: 999;
`;

document.body.appendChild(scrollTopBtn);

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// 移动端菜单功能
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuBtn.innerHTML = navLinks.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
}

// 添加淡入动画到元素
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
        }
    });
}, observerOptions);

// 观察需要淡入的元素
document.querySelectorAll('.post-card, .gallery-item, .detail-item').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// 页面加载动画
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // 添加加载完成动画
    const loader = document.createElement('div');
    loader.id = 'page-loader';
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #e6c9ff 0%, #b19cd9 100%);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        transition: opacity 0.5s, visibility 0.5s;
    `;
    
    loader.innerHTML = `
        <div style="text-align: center;">
            <i class="fas fa-heart" style="font-size: 4rem; color: #5a3d8a; margin-bottom: 20px; animation: heartbeat 1.5s infinite;"></i>
            <p style="color: #5a3d8a; font-size: 1.2rem; font-weight: bold;">与查理苏的日常手札</p>
        </div>
    `;
    
    document.body.appendChild(loader);
    
    // 3秒后隐藏加载动画
    setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
        setTimeout(() => {
            loader.remove();
        }, 500);
    }, 2000);
});

// 添加心跳动画
const style = document.createElement('style');
style.textContent = `
    @keyframes heartbeat {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
    
    .fade-in {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.5s ease, transform 0.5s ease;
    }
    
    .fade-in-visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(style);