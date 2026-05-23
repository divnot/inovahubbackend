import React from "react";

export default function InovaHubShowcase(){

const features=[
{
title:"Social Feed",
desc:"Post updates, grow audience, share ideas and build personal brand.",
img:"/feed.jpg"
},
{
title:"Stories Feature",
desc:"Upload stories, engage followers and increase reach.",
img:"/story.jpg"
},
{
title:"Booking Platform",
desc:"Book services, appointments and creators instantly.",
img:"/booking.jpg"
},
{
title:"Internship Apply",
desc:"Discover internships and apply directly from app.",
img:"/internship.jpg"
},
{
title:"Leaderboard Competition",
desc:"Compete with creators and rank globally.",
img:"/leaderboard.jpg"
},
{
title:"Communities",
desc:"Create groups and collaborate with innovators.",
img:"/community.jpg"
}
]


return(

<div className="
bg-[#f8fcff]
overflow-hidden
text-slate-900">


{/* ==========================
HERO
========================== */}

<section className="
min-h-screen
relative
px-6
lg:px-20
flex
items-center">


<div className="
absolute
w-[700px]
h-[700px]
bg-cyan-200/30
blur-[160px]
rounded-full
top-0
left-0"/>



<div className="
grid
lg:grid-cols-2
gap-20
items-center">


<div>

<div className="
inline-flex
bg-white
shadow-xl
rounded-full
px-5 py-3">

🚀 All In One Innovation App

</div>


<h1 className="
text-6xl
md:text-8xl
font-black
leading-[0.9]
mt-10">

Everything
You Need

<span className="
block
text-blue-600">

Inside One App

</span>

</h1>



<p className="
text-gray-600
mt-8
max-w-xl">

Social feed,
stories,
internships,
booking,
leaderboards,
communities and more.

</p>


<div className="
flex
gap-5
mt-12
flex-wrap">

<button className="
bg-blue-600
text-white
px-8 py-5
rounded-2xl">

Download App

</button>

<button className="
bg-white
shadow-xl
px-8 py-5
rounded-2xl">

Explore Features

</button>

</div>

</div>





{/* FLOATING PHONES */}

<div className="
relative
h-[700px]">


<div className="
absolute
left-0
top-20
rotate-[-12deg]
w-[230px]
h-[470px]
rounded-[40px]
overflow-hidden
border-[8px]
border-black
shadow-2xl">

<img
src="/feed.jpg"
className="
w-full
h-full
object-cover"/>

</div>



<div className="
absolute
right-10
top-0
rotate-[12deg]
w-[230px]
h-[470px]
rounded-[40px]
overflow-hidden
border-[8px]
border-black
shadow-2xl">

<img src="/story.jpg"/>

</div>



<div className="
absolute
bottom-0
left-[25%]
w-[250px]
h-[520px]
rounded-[40px]
overflow-hidden
border-[8px]
border-black
shadow-2xl">

<img src="/community.jpg"/>

</div>

</div>

</div>

</section>







{/* FEATURE SHOWCASE */}

{features.map((item,index)=>(

<section
key={index}
className="
py-32
px-6
lg:px-20">

<div className={`
grid
lg:grid-cols-2
gap-20
items-center

${index%2===1?
"lg:flex-row-reverse":""}

`}>



<div className={`
${index%2!==0?
"lg:order-2":""}
`}>

<h2 className="
text-5xl
lg:text-7xl
font-black">

{item.title}

</h2>


<p className="
mt-8
text-gray-600
text-lg">

{item.desc}

</p>



<div className="
flex
gap-4
mt-10">

<div className="
bg-blue-100
rounded-full
px-5 py-2">

12K+ users

</div>

<div className="
bg-cyan-100
rounded-full
px-5 py-2">

Trending

</div>

</div>

</div>





<div className="
flex
justify-center">

<div className="
w-[280px]
h-[560px]
rounded-[50px]
overflow-hidden
border-[8px]
border-black
shadow-2xl
hover:-translate-y-4
transition">

<img
src={item.img}
className="
w-full
h-full
object-cover"/>

</div>

</div>

</div>

</section>

))}








{/* LEADERBOARD SECTION */}

<section className="
py-32
bg-blue-50
px-6">

<h2 className="
text-center
text-6xl
font-black">

Creator Leaderboards

</h2>


<div className="
grid
md:grid-cols-3
gap-8
max-w-6xl
mx-auto
mt-20">

{[
["#1","Aman","18K"],
["#2","Riya","16K"],
["#3","Dev","12K"]

].map(i=>(

<div className="
bg-white
rounded-[35px]
shadow-xl
p-10
text-center">

<h2 className="
text-5xl
font-black
text-blue-600">

{i[0]}

</h2>

<p>{i[1]}</p>

<p className="
text-gray-500">

{i[2]} pts

</p>

</div>

))}

</div>

</section>








{/* AUTO SLIDER */}

<section className="
overflow-hidden
py-28">

<div className="
flex
gap-8
animate-[scroll_25s_linear_infinite]
w-max">

{[
"Stories",
"Bookings",
"Communities",
"Feed",
"Internships",
"Competition"

].concat([
"Stories",
"Bookings",
"Communities"
])

.map(i=>(

<div className="
bg-white
rounded-[35px]
shadow-xl
p-10
min-w-[250px]">

{i}

</div>

))}

</div>

</section>








{/* PLAYSTORE */}

<section className="
py-32
px-6">

<div className="
bg-gradient-to-r
from-blue-600
to-cyan-500
rounded-[50px]
text-white
p-20
text-center">

<h2 className="
text-6xl
font-black">

Experience InovaHub

</h2>


<p className="
mt-6
text-xl">

Join communities,
apply internships,
grow audience.

</p>


<button className="
bg-white
text-blue-600
px-10 py-5
rounded-2xl
mt-10">

Download On PlayStore

</button>

</div>

</section>




<style jsx>{`

@keyframes scroll{

0%{
transform:translateX(0)
}

100%{
transform:translateX(-100%)
}

}

`}</style>

</div>

)

}