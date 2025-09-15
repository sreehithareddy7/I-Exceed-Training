const student={
    name:"Cherry",
    greetings:function()
    {
        console.log(`Welcome Mr ${this.name}`);
    }
};
 
 
 
setTimeout(student.greetings.bind(student),1000);
 
setTimeout(function(){
 student.greetings();  
},2000);