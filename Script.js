document.addEventListener('DOMContentLoaded', () => {
const params = new URLSearchParams(window.location.search);
const state = params.get('state');
const zoneDetailsContainer = document.getElementById('zone-details');
const crimeData = {
mumbai: {
title: 'Mumbai',
description: 'Mumbai is a red zone with a high crime rate, particularly in certain areas. It is advised to take
precautions.'
},
delhi: {
title: 'Delhi',
description: 'Delhi has areas classified as green zones with low crime rates, but there are still some highrisk areas. Stay vigilant.',
},
// Add more states and their details here
};
if (state && crimeData[state]) {
const zone = crimeData[state];
zoneDetailsContainer.innerHTML = `
<div class="zone red-zone">
<h3>${zone.title}</h3>
<p>${zone.description}</p>
</div>
`;
} else {
zoneDetailsContainer.innerHTML = `<p>No crime details available for this state.</p>`;
}
});