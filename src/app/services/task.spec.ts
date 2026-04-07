import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TaskService } from './task';

describe('TaskService', () => {
  let service: TaskService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TaskService]
    });
    service = TestBed.inject(TaskService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  it('should calculate completionRate correctly', () => {
    // Simuler des tâches (1 terminée sur 2)
    service.tasks.set([
      { id: '1', title: 'T1', status: 'DONE' } as any,
      { id: '2', title: 'T2', status: 'TODO' } as any
    ]);
    expect(service.stats().completionRate).toBe(50);
  });

  it('should delete a task via DELETE request', () => {
    service.deleteTask('1').subscribe();
    const req = httpMock.expectOne('http://localhost:3000/tasks/1');
    expect(req.request.method).toBe('DELETE');
    req.flush({});
  });
});