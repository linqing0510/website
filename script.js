// 汉堡菜单交互
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
            
            // 关闭移动端菜单
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
});

// 滚动效果
function handleScroll() {
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');
    
    scrollRevealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('active');
        }
    });
}

window.addEventListener('scroll', handleScroll);
// 初始检查
window.addEventListener('load', handleScroll);

// 高德地图初始化
window.addEventListener('load', function() {
    // 初始化地图
    var map = new AMap.Map('map', {
        zoom: 15,
        center: [116.397428, 39.90923], // 北京市中心坐标
        resizeEnable: true
    });
    
    // 添加标记点
    var marker = new AMap.Marker({
        position: [116.397428, 39.90923],
        title: '蛋蛋科技'
    });
    
    marker.setMap(map);
    
    // 添加地图控件
    map.addControl(new AMap.NavigationControl());
    map.addControl(new AMap.Scale());
    map.addControl(new AMap.OverviewMap());
});