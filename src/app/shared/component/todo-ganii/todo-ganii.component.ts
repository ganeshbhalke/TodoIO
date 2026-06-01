import { Component, OnInit } from '@angular/core';
import { ITodos } from '../../modules/ganesh';
import { SnackBarService } from '../../service/snack-bar.service';

@Component({
  selector: 'app-todo-ganii',
  templateUrl: './todo-ganii.component.html',
  styleUrls: ['./todo-ganii.component.scss']
})
export class TodoGaniiComponent implements OnInit {

  edittodoObj!: ITodos;

  constructor(
    private snackgana:SnackBarService
  ) { }

  ngOnInit(): void {
  }


  todoArr:ITodos[]=[
    {
  todoItem: 'India',
  isComplated: true,
  todoId: '128'
},
{
  todoItem: 'Australia',
  isComplated: false,
  todoId: '129'
},
{
  todoItem: 'Canada',
  isComplated: true,
  todoId: '130'
},
{
  todoItem: 'Japan',
  isComplated: false,
  todoId: '131'
},
{
  todoItem: 'Germany',
  isComplated: true,
  todoId: '132'
},
{
  todoItem: 'Brazil',
  isComplated: false,
  todoId: '133'
}

  ]


getEditId(todo:ITodos){
  this.edittodoObj=todo
  console.log(todo);
}
  

getUpadetTodo(gana:ITodos){
  let getIndex=this.todoArr.findIndex(n=>n.todoId === gana.todoId)
  this.todoArr[getIndex]=gana
  this.snackgana.openSnackBar(`The TodoItem with Id ${gana.todoId} Updated Successfully!!`)
  
}


getNewTodo(std:ITodos){
this.todoArr.push(std)
console.log(std);
this.snackgana.openSnackBar(`The New Todo With id ${std.todoId} Added successfully!!`)


}

getremoveId(id:ITodos){
  let getindex=this.todoArr.findIndex(n =>n.todoId === id.todoId)
  this.todoArr.splice(getindex,1)
  this.snackgana.openSnackBar(`The TodoItem with Id ${id.todoId} Removed Successfully!!`)

}
 
}
