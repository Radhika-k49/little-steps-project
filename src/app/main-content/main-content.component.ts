import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-main-content',
  standalone:true,
  imports: [RouterLink,FormsModule],
  templateUrl: './main-content.component.html',
  styleUrl: './main-content.component.css',
})
export class MainContentComponent 
{
     pName!:string;
     cName!:string;
     age!:string;
     requiredService!:string;
     phone!:string;
     city!:string;
     pin!:string;

     dName!:string;
     experiance!:string;
     contact!:string;
     dCity!:string;
     dPin!:string;


     router = inject(Router);

     onSubmit()
     {
          console.log(
                         {
                             parentName: this.pName,
                             childName: this.cName,
                             childAge: this.age,
                             serviceRequired: this.requiredService,
                             number: this.phone,
                             city: this.city,
                             pincode: this.pin,
                         }
                     );

         this.router.navigate(["/submitted"],{replaceUrl:true});

     }


     onSubmit2()
     {
            console.log(
                         {
                             daycareName: this.dName,
                             experiance: this.experiance,
                             contact: this.contact,
                             daycareCity: this.dCity,
                             daycarePincode: this.dPin,
                         }
                     );

           this.router.navigate(["/submitted"],{replaceUrl:true});       
        
     }

}