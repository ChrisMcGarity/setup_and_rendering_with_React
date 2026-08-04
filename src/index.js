import React from 'react';
import ReactDOM from 'react-dom';

const color1 = React.createElement('li', {}, 'Green');
const color2 = React.createElement('li', {}, 'Red');
const color3 = React.createElement('li', {}, 'Blue');

const band1 = React.createElement('li', {}, 'Nirvana');
const band2 = React.createElement('li', {}, 'Alice in Chains');
const band3 = React.createElement('li', {}, 'Slayer');
 
const food1 = React.createElement('li', {}, 'Pizza');
const food2 = React.createElement('li', {}, 'Burgers');
const food3 = React.createElement('li', {}, 'Tacos');

const website1 = React.createElement('li', {}, 
    React.createElement('a', { href: 'https://www.google.com' }, 'Google')
);
const website2 = React.createElement('li', {}, 
    React.createElement('a', { href: 'https://www.wikipedia.org' }, 'Wikipedia')
);
const website3 = React.createElement('li', {}, 
    React.createElement('a', { href: 'https://www.facebook.com' }, 'Facebook')
);
ReactDOM.render(
    React.createElement('div', {},
    React.createElement('h1', {}, 'My Favorite Things'),

    React.createElement('ul', {}, 'Colors',
        React.createElement('ol', {}, color1, color2, color3)),

    React.createElement('ul', {}, 'Bands',
        React.createElement('ol', {}, band1, band2, band3)),

    React.createElement('ul', {}, 'Foods',
        React.createElement('ol', {}, food1, food2, food3)),

    React.createElement('ul',{}, 'Websites',
        React.createElement('ol', {}, website1, website2, website3)),
    ),
    document.getElementById('root'));