// Elementləri tap
var searchBox = document.querySelector('.search-box');
var input = document.querySelector('#inpt');
var addBtn = document.querySelector('#btn-add');
var taskList = document.querySelector('.task-list');
var sortBtn = document.querySelector('#btn-srt');
var sortImg = sortBtn.querySelector('img');
var clearBtn = document.querySelector('#dlt');

// Tapşırıqları saxlayan massiv
var arr = [];

// Sıralama istiqaməti (true = A→Z, false = Z→A)
var increasing = true;

// ── X düyməsi ───────────────────────────────────────

clearBtn.addEventListener('click', function() {
    input.value = '';
});

// ── Add düyməsi ─────────────────────────────────────

addBtn.addEventListener('click', function() {
    if (input.value.trim() === '') return;
    arr.push(input.value.trim());
    input.value = '';
    goster();
});

// Add düyməsi hover
addBtn.addEventListener('mouseover', function() {
    addBtn.querySelector('.plus-circle img').src = 'images/addhov.svg';
});
addBtn.addEventListener('mouseout', function() {
    addBtn.querySelector('.plus-circle img').src = 'images/addbtn.svg';
});

// ── Siyahını ekrana çıxar ───────────────────────────

function goster() {
    taskList.innerHTML = '';

    arr.forEach(function(item, index) {
        taskList.innerHTML += `
            <li>
                <span>${index + 1}. ${item}</span>
                <div class="btn-group">
                    <button class="edit-btn">
                        <img src="images/qelem.svg" class="edit-icon-img">
                    </button>
                    <button class="delete-btn">
                        <img src="images/legv.svg" class="delete-icon-img">
                    </button>
                </div>
            </li>
        `;
    });
}

// ── Siyahıya klik ───────────────────────────────────

taskList.addEventListener('click', function(e) {

    // Sil düyməsi
    if (e.target.closest('.delete-btn')) {
        var li = e.target.closest('li');
        var index = Array.from(taskList.children).indexOf(li);
        arr.splice(index, 1);
        goster();
    }

    // Redaktə düyməsi
    if (e.target.closest('.edit-btn')) {
        var li = e.target.closest('li');
        var index = Array.from(taskList.children).indexOf(li);
        li.innerHTML = `
            <input class="inline-edit" value="${arr[index]}">
            <button class="save-btn">
                <img src="images/addbtn.svg">
            </button>
        `;
    }

    // Saxla düyməsi
    if (e.target.closest('.save-btn')) {
        var li = e.target.closest('li');
        var index = Array.from(taskList.children).indexOf(li);
        arr[index] = li.querySelector('.inline-edit').value;
        goster();
    }
});

// ── Siyahıya hover ──────────────────────────────────

taskList.addEventListener('mouseover', function(e) {

    // Silmə ikonu hover
    if (e.target.classList.contains('delete-icon-img')) {
        e.target.src = 'images/legvhov.svg';
    }

    // Redaktə ikonu hover
    if (e.target.classList.contains('edit-icon-img')) {
        e.target.src = 'images/qelemhov.svg';
    }
});

taskList.addEventListener('mouseout', function(e) {

    // Silmə ikonu normal
    if (e.target.classList.contains('delete-icon-img')) {
        e.target.src = 'images/legv.svg';
    }

    // Redaktə ikonu normal
    if (e.target.classList.contains('edit-icon-img')) {
        e.target.src = 'images/qelem.svg';
    }
});

// ── Çeşidlə düyməsi ────────────────────────────────

sortBtn.addEventListener('click', function() {
    if (increasing) {
        // A → Z sırala
        arr.sort(function(a, b) { return a.localeCompare(b, 'az'); });
        sortImg.src = 'images/yuxaridef.svg';
    } else {
        // Z → A sırala
        arr.sort(function(a, b) { return b.localeCompare(a, 'az'); });
        sortImg.src = 'images/asagidef.svg';
    }
    increasing = !increasing;
    goster();
});

// Çeşidlə hover
sortBtn.addEventListener('mouseover', function() {
    sortImg.src = increasing ? 'images/asagihov.svg' : 'images/yuxarihov.svg';
});

sortBtn.addEventListener('mouseout', function() {
    sortImg.src = increasing ? 'images/asagidef.svg' : 'images/yuxaridef.svg';
});