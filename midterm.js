document.addEventListener('DOMContentLoaded', function() {

    const table = document.getElementById('my-table');

    const btnWidth200 = document.getElementById('btn-width-200');
    const btnWidth500 = document.getElementById('btn-width-500');
    const btnBorder1 = document.getElementById('btn-border-1');
    const btnBorder10 = document.getElementById('btn-border-10');
    const btnBorder20 = document.getElementById('btn-border-20');
    const btnBgLight = document.getElementById('btn-bg-light');
    const btnBgDark = document.getElementById('btn-bg-dark');
    const btnReset = document.getElementById('btn-reset-style');

    if (table) {
        btnWidth200.addEventListener('click', function() {
            table.style.width = '200px';
        });
        btnWidth500.addEventListener('click', function() {
            table.style.width = '500px';
        });
        btnBorder1.addEventListener('click', function() {
            table.style.borderWidth = '1px';
            table.style.borderSpacing = '1px';
        });
        btnBorder10.addEventListener('click', function() {
            table.style.borderWidth = '10px';
            table.style.borderSpacing = '10px';
        });
        btnBorder20.addEventListener('click', function() {
            table.style.borderWidth = '20px';
            table.style.borderSpacing = '20px';
        });
        btnBgLight.addEventListener('click', function() {
            table.style.backgroundColor = '#f0f0f0'; 
        });
        btnBgDark.addEventListener('click', function() {
            table.style.backgroundColor = '#424242'; 
        });
        btnReset.addEventListener('click', function() {
            table.removeAttribute('style');
        });
    }
    const polaroidImage = document.getElementById('polaroid-image');
    const imageCounter = document.getElementById('image-counter');
    const captionText = document.getElementById('image-caption-text');
    const btnPrev = document.getElementById('btn-prev-image');
    const btnNext = document.getElementById('btn-next-image');

    if (polaroidImage) {
        const images = [
            { src: '1.jpg', alt: '圖片 1', caption: '期中考完跟大家來吃飯' },
            { src: '2.jpg', alt: '圖片 2', caption: '吃員工餐的428' },
            { src: '3.jpg', alt: '圖片 3', caption: '我也不知道我在幹嘛' },
            { src: '4.jpg', alt: '圖片 4', caption: '想當網美照的428' },
            { src: '5.jpg', alt: '圖片 5', caption: '拍過最讚的風景' }
        ];
        
        const totalImages = images.length; 
        let currentIndex = 0; 
        function updateImage(index) {
            const imageData = images[index];

            polaroidImage.src = imageData.src;
            polaroidImage.alt = imageData.alt;

            captionText.textContent = imageData.caption;

            imageCounter.textContent = `Image ${index + 1} of ${totalImages}`;
        }

        btnNext.addEventListener('click', function() {
            currentIndex++;

            if (currentIndex >= totalImages) {
                currentIndex = 0; 
            }
            
            updateImage(currentIndex);
        });

        btnPrev.addEventListener('click', function() {
            currentIndex--;

            if (currentIndex < 0) {
                currentIndex = totalImages - 1; 
            }
            
            updateImage(currentIndex);
        });
        updateImage(currentIndex);
    }
});

    const canvas = document.getElementById('dream-canvas');

    if (canvas) {
        const ctx = canvas.getContext('2d');
        const width = canvas.width;  
        const height = canvas.height;

        const bgGradient = ctx.createLinearGradient(0, 0, 0, height);
        bgGradient.addColorStop(0, '#000033'); 
        bgGradient.addColorStop(1, '#1a0033');
        
        ctx.fillStyle = bgGradient;
        ctx.fillRect(0, 0, width, height); 
        function drawStars() {
            ctx.fillStyle = 'white';
            for (let i = 0; i < 150; i++) {
                const x = Math.random() * width;
                const y = Math.random() * height;
                const radius = Math.random() * 1.5;
                ctx.beginPath();
                ctx.arc(x, y, radius, 0, Math.PI * 2); 
                ctx.fill();
            }
        }
        drawStars();

        ctx.fillStyle = '#aa88ff';
        ctx.beginPath();
        ctx.arc(150, 150, 80, 0, Math.PI * 2); 
        ctx.fill();
        ctx.strokeStyle = '#ddbbff'; 
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.ellipse(150, 150, 120, 30, Math.PI / 6, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#cccccc'; 
        ctx.fillRect(600, 100, 50, 10); 
        ctx.fillRect(620, 90, 10, 30); 
        ctx.fillStyle = '#ff9900'; 
        ctx.beginPath();
        ctx.arc(700, 300, 25, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'white';
        ctx.font = 'bold 40px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('428的破審美觀', width / 2, height - 50); 
    }