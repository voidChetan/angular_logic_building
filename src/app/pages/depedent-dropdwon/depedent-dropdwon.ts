import { Component, effect, OnInit, signal, WritableSignal } from '@angular/core';
import { TopicInfo } from "../../reusableComponents/topic-info/topic-info";
import { SlicePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-depedent-dropdwon',
  imports: [TopicInfo,FormsModule],
  templateUrl: './depedent-dropdwon.html',
  styleUrl: './depedent-dropdwon.css',
})
export class DepedentDropdwon implements OnInit {
 

  stateList: IState[] = [
    { stateId: 121, stateName: 'Maharashtra' },
    { stateId: 123, stateName: 'Rajsthan' },
    { stateId: 124, stateName: 'Goa' }
  ];

  cityList: ICity[] = [
    { cityId: 1, cityName: 'Mumbai', stateId: 121 },
    { cityId: 2, cityName: 'Pune', stateId: 121 },
    { cityId: 3, cityName: 'Nagpur', stateId: 121 },
    { cityId: 4, cityName: 'Nashik', stateId: 121 },

    { cityId: 5, cityName: 'Jaipur', stateId: 123 },
    { cityId: 6, cityName: 'Udaipur', stateId: 123 },
    { cityId: 7, cityName: 'Jodhpur', stateId: 123 },
    { cityId: 8, cityName: 'Kota', stateId: 123 },

    { cityId: 9, cityName: 'Panaji', stateId: 124 },
    { cityId: 10, cityName: 'Margao', stateId: 124 },
    { cityId: 11, cityName: 'Vasco da Gama', stateId: 124 },
    { cityId: 12, cityName: 'Mapusa', stateId: 124 }
  ];

  filteredCityList: ICity[]= [];

  deptList =  signal<any[]>([]);
  designationList =  signal<any[]>([]);

  deptId: string = '';

  selectedStateSignal = signal<number>(0);

  filteredCityList2: ICity[]= [];

  

  constructor(private http: HttpClient) { 
    effect(()=>{
      debugger;
      if(this.selectedStateSignal() != 0) {
         this.filteredCityList2 =  this.cityList.filter(m=>m.stateId == this.selectedStateSignal());
      }
    })
  }

  ngOnInit(): void {
    this.getDepts();
  }

  onState2Chnages(event:any) {
    const statId =  event.target.value;
    this.selectedStateSignal.set(statId);
  }

  getDepts() {
    this.http.get("https://api.freeprojectapi.com/api/EmployeeApp/GetDepartments").subscribe({
      next:(res:any)=>{
        this.deptList.set(res)
      }
    })
  }

  getDesignationByDeptId() {
    this.http.get("https://api.freeprojectapi.com/api/EmployeeApp/GetDesignationsByDeptId?deptId="+ this.deptId).subscribe({
      next:(res:any)=>{
        this.designationList.set(res)
      }
    })
  }

  onStateChange(event: any) {
    debugger;
    const statId =  event.target.value;
    const stateCity =  this.cityList.filter(m=>m.stateId == statId);
    this.filteredCityList = stateCity;
  }

}


interface IState {
  stateName: string;
  stateId: number;
}

interface ICity {
  cityName: string;
  stateId: number;
  cityId: number;
}