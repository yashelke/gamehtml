const nextButton=document.querySelector('.next-btn');
const video=document.querySelector('.hero-video');


const movielist=['videos/hero-1.mp4','videos/hero-2.mp4','videos/hero-3.mp4','videos/hero-4.mp4',];

let index=0;

nextButton.addEventListener('click',()=>
{
    index+=1;
    video.src=movielist[index];
    if (index === 3)
    {
        index=-1;
    }
})

// Changes i made

// const switchButton=document.querySelector('.next-btn1'); 
// const imageBox=document.querySelector('.image-box img');


// const imagelist=['images/hero-1.jpg','images/hero-2.jpg','images/hero-3.jpg','images/hero-4.jpg',];

// let img=0;

// switchButton.addEventListener('click',()=>
// {
//     img+=1;
//     imageBox.src=imagelist[img];
//     if (img === 3)
//     {
//         img=-1;
//     }
// })

const switchButton = document.querySelector('.next-btn1'); 
const imageBox = document.querySelector('.image-box img'); // Select the <img> inside the box

const imagelist = [
    'images/gta5.jpg',
    'images/pagan min.jpg',
    'images/u4.jpg',
    'images/tommy.jpg',
    'images/cod.jpg'
];

let img = 0;

switchButton.addEventListener('click', () => {
  img = (img + 1) % imagelist.length; // Loop back to 0 after last image
  imageBox.src = imagelist[img];
});
