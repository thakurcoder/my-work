NEXT JS NOTES 


# NEXT JS ROUTERS
Q. what is router 
Ans :- router is a device or software, which recives the request and send it to the right destination 

1. network router :- move data from i device to network
2. application router :- match the URL to pages 

Q. Router in web application 
Ans :- in web application find the page for specific URL 

2. ROUTE IN NEXT JS

there are 2 pes of router :- 
1. app router  :- 
2. pages router 


# server component and client component 
1. server component :- which run on the server and send the html to the clien. by default everything in next js is a server component.

- by default server component 
- don't re-render 
- Not included in brower bundel :- means you store api key in server cmponent because they don't get exposed to browser.
- rsc stream
- can't pass a function as props 
- no browser api

2. client component :- which run on client side. like some thing which need browser like button, hover effect, event handler etc. we use "use client" to make a component as a client component. 

- 'use client'
- can re-render
- included in browser bundle
- lifecycle hooks are not allowed
- can't have rsc as child :- always check the client componet should be leaf in the  of component tree
- browser api are allowed


# next js has exted fetch api 
1. static side generat(SSG) :- data pre rendered at build time. 
ex :- fetch('https...,{cache :force-cache}) 

2. incremental static regeneration :- fetch data at serten time. 
efetch('https...', {next: {revalidate : 60 }}) 

3. server side rendering :- no caching fetch everytime



# rendering spectrum in nect js
1. static : pre built and cached for ever
2.  dynamic :  render per request
3. revalidated : rebuild preodically
4. streaming : prograsively streamed chunks

