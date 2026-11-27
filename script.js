const commentForm = document.getElementById('commentForm');
const commentList = document.getElementById('commentList');

if (commentForm && commentList) {
    let savedComments = JSON.parse(localStorage.getItem('veisze_room_comments')) || [];

    savedComments.forEach((comment, index) => {
        renderCommentCard(comment, index);
    });

    commentForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const nameInput = document.getElementById('name');
        const messageInput = document.getElementById('message');

        const name = nameInput.value.trim();
        const message = messageInput.value.trim();

        if (name === '' || message === '') return;

        const today = new Date().toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });

        const newComment = { name, message, date: today };
        savedComments.push(newComment);
        localStorage.setItem('veisze_room_comments', JSON.stringify(savedComments));

        renderCommentCard(newComment, savedComments.length - 1);
        commentForm.reset();
    });
}

function renderCommentCard(comment, index) {
    const card = document.createElement('div');
    card.className = 'comment-card';

    card.innerHTML = `
        <div class="comment-header">
            <strong>${escapeHTML(comment.name)}</strong>
            <div>
                <span class="comment-date">${comment.date}</span>
                <button type="button" class="delete-btn" onclick="deleteComment(${index})">Delete</button>
            </div>
        </div>
        <p>${escapeHTML(comment.message)}</p>
    `;

    commentList.appendChild(card);
}

function deleteComment(index) {
    let savedComments = JSON.parse(localStorage.getItem('veisze_room_comments')) || [];
    savedComments.splice(index, 1);
    localStorage.setItem('veisze_room_comments', JSON.stringify(savedComments));
    location.reload();
}

function escapeHTML(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

const hour = new Date().getHours();
let greeting = "";

if (hour >= 0 && hour <= 11) {
    greeting = "Good Morning! Welcome to Vei Sze's Room";
} else if (hour === 12) {
    greeting = "Good Afternoon! Welcome to Vei Sze's Room";
} else if (hour >= 13 && hour <= 18) {
    greeting = "Good Evening! Welcome to Vei Sze's Room";
} else {
    // 19 - 23
    greeting = "Good Night! Welcome to Vei Sze's Room";
}

const dynamicGreeting = document.getElementById("dynamicGreeting");
if (dynamicGreeting) {
    dynamicGreeting.textContent = greeting;
}

// ==================== 3. Portfolio 作品分类筛选 + Lightbox 弹窗 ====================
const filterButtons = document.querySelectorAll('.filter-btn');
const workCards = document.querySelectorAll('.work-card');
const lightboxModal = document.getElementById('lightboxModal');

if (filterButtons.length > 0 && workCards.length > 0) {
    // 1. Category filter
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            workCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// 2. Click card to preview image in lightbox (skip when clicking PDF/action buttons or links)
if (lightboxModal && workCards.length > 0) {
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDesc = document.getElementById('lightboxDesc');
    const closeLightbox = document.getElementById('closeLightbox');

    workCards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('a, button, .btn')) return;

            const img = card.querySelector('img');
            const title = card.querySelector('h3');
            const desc = card.querySelector('p');

            if (img && lightboxImg) lightboxImg.src = img.src;
            if (lightboxTitle) lightboxTitle.textContent = title ? title.textContent : '';
            if (lightboxDesc) lightboxDesc.textContent = desc ? desc.textContent : '';

            lightboxModal.classList.add('show');
        });
    });

    if (closeLightbox) {
        closeLightbox.addEventListener('click', () => {
            lightboxModal.classList.remove('show');
        });
    }

    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            lightboxModal.classList.remove('show');
        }
    });
}
// ==================== 5. Video 防重叠播放 + 当前播放高亮 ====================
const videos = document.querySelectorAll('.video-item-card video, video');

if (videos.length > 0) {
    videos.forEach(currentVideo => {
        // 开始播放时：暂停其他视频，并高亮当前卡片
        currentVideo.addEventListener('play', () => {
            videos.forEach(otherVideo => {
                if (otherVideo !== currentVideo && !otherVideo.paused) {
                    otherVideo.pause();
                }
            });

            document.querySelectorAll('.video-item-card.playing').forEach(card => {
                card.classList.remove('playing');
            });

            const parentCard = currentVideo.closest('.video-item-card');
            if (parentCard) {
                parentCard.classList.add('playing');
            }
        });

        // 暂停或播放结束时：移除当前卡片高亮
        ['pause', 'ended'].forEach(eventName => {
            currentVideo.addEventListener(eventName, () => {
                const parentCard = currentVideo.closest('.video-item-card');
                if (parentCard) {
                    parentCard.classList.remove('playing');
                }
            });
        });
    });
}

// ==================== 6. Site-Wide Back to Top Button ====================
const backToTopBtn = document.getElementById('backToTopBtn');

if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 260) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

function updateBackgroundByTime() {
    const hour = new Date().getHours();
    document.body.classList.remove("time-day", "time-night");

    if (hour >= 19 && hour <= 23) {
        document.body.classList.add("time-night");
    } else {
        document.body.classList.add("time-day");
    }
}


