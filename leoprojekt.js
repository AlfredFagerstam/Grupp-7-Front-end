/* Hämtar elementen från leo.html */
const projectSearch = document.getElementById('projectSearch');
const sortAscendingButton = document.getElementById('sortAscendingButton');
const sortDescendingButton = document.getElementById('sortDescendingButton');
const projectGrid = document.getElementById('projectGrid');
const detailsPanel = document.getElementById('detailsPanel');
const detailsTitle = document.getElementById('detailsTitle');
const detailsFirst = document.getElementById('detailsFirst');
const detailsSecond = document.getElementById('detailsSecond');
const projectList = document.getElementById('projectList');

/* Alla projekt från filen sparas här */
let allProjects = [];

let detailsOpen = false;

/* Fyller detaljrutan med information */
const fillDetailsPanel = (project) => {
    detailsTitle.textContent = project.title;
    detailsFirst.textContent = project.details[0];
    detailsSecond.textContent = project.details[1];
};

/* Markerar kortet och visar detaljerna */
const showDetails = (project, projectCard) => {
    detailsOpen = true;
    projectCard.classList.add('selected');
    projectGrid.classList.add('project-selected');
    fillDetailsPanel(project);
    detailsPanel.classList.add('details-open');
};

/* Går tillbaka till default-vyn */
const resetSelection = () => {
    detailsOpen = false;
    projectGrid.classList.remove('project-selected');
    detailsPanel.classList.remove('details-open');
};

/* Skapar ett kort för ett projekt */
const writeProjectToDom = (project) => {
    const projectCard = document.createElement('div');
    projectCard.classList.add('card');

    const projectTitle = document.createElement('h3');
    projectTitle.textContent = project.title;

    const projectCustomer = document.createElement('p');
    projectCustomer.classList.add('customer');
    projectCustomer.textContent = 'Kund: ' + project.customer;

    const projectDescription = document.createElement('p');
    projectDescription.textContent = project.description;

    projectCard.appendChild(projectTitle);
    projectCard.appendChild(projectCustomer);
    projectCard.appendChild(projectDescription);

    /* Visar detaljer eller uppdaterar listan */
    projectCard.addEventListener('click', () => {
        if (detailsOpen) {
            updateProjectList();
        } else {
            showDetails(project, projectCard);
        }
    });

    projectList.appendChild(projectCard);
};

/* Returnerar projekt som matchar söktexten */
const getVisibleProjects = () => {
    const searchText = projectSearch.value.toLowerCase();

    return allProjects.filter((project) => {
        return project.title.toLowerCase().includes(searchText);
    });
};

/* Skapar kort för de projekt som skickas in */
const showProjects = (projects) => {
    projectList.textContent = '';
    projects.forEach((project) => {
        writeProjectToDom(project);
    });
};

/* Uppdaterar listan */
const updateProjectList = () => {
    resetSelection();
    showProjects(getVisibleProjects());
};

/* Uppdaterar listan i realtid */
projectSearch.addEventListener('input', () => {
    updateProjectList();
});

/* Sorterar alla projekt i bokstavsordning efter titel */
sortAscendingButton.addEventListener('click', () => {
    allProjects.sort((a, b) => {
        return a.title.localeCompare(b.title, 'sv');
    });
    updateProjectList();
});

/* Sorterar alla projekt i omvänd bokstavsordning efter titel */
sortDescendingButton.addEventListener('click', () => {
    allProjects.sort((a, b) => {
        return b.title.localeCompare(a.title, 'sv');
    });
    updateProjectList();
});

/* Läser in projekten från leoprojekt.json med Axios */
axios.get('leoprojekt.json')
    .then((response) => {
        allProjects = response.data;
        updateProjectList();
    })
    .catch((error) => {
    console.log(error);

    const errorMessage = document.createElement('p');
    errorMessage.textContent = 'Projekten kunde inte läsas in. Försök igen senare.';
    
    projectList.appendChild(errorMessage);
});