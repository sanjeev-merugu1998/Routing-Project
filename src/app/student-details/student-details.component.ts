import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [],
  templateUrl: './student-details.component.html',
  styleUrl: './student-details.component.css'
})
export class StudentDetailsComponent implements OnInit{

  studentId: string | null ='';

  constructor(private route: ActivatedRoute){}

  ngOnInit(): void {
    this.studentId = this.route.snapshot.paramMap.get('id');
  }

   

}
