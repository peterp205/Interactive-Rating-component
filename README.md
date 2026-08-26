# Frontend Mentor - Interactive rating component solution

This is a solution to the [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Select and submit a number rating
- See the "Thank you" card state after submitting a rating

### Screenshot

![](./screenshots/workingRatings.png)
![](./screenshots/workingThankyou.png)


### Links

- Solution URL: [Add solution URL here](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI)
- Live Site URL: [Add live site URL here](https://peterp205.github.io/Interactive-Rating-component/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Vanillia Javascript
- Gemini AI (for guidance and advice)


### What I learned

I first had an issue with removing content using Javascript I kept one section defined as an id however with a display of flexbox this was overriding my display: hidden rule; on the class of "Hidden" I was adding/

I was happy with the adding and removing of classes using JS as seen  below:
```js

form.addEventListener('submit', (e) => {
    ...
    rate.classList.add('hidden');
    thankyou.classList.remove('hidden');
});
```



### Continued development

If I was to continue this project I would like to play around with linking to a server to collate the response and automate sending email confirmaitons out.


### AI Collaboration

- I used Gemini AI as a tool for support
- One way i used the AI was debugging. When something wasn't working I would try to solve the issue then when stuck put it into AI and ask it to guide with questioning me to a potential solution
- It most of the time worked well at guiding although I am still learning how to ensure it doesn't just give some answers.


## Author

- Website - [Peter Brewster](https://cv.cactiwebdesign.com/)
- Frontend Mentor - [@peterp205](https://www.frontendmentor.io/profile/peterp205)


