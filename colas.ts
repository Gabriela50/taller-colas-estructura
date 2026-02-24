class Queue<T> {
  private items: T[] = [];

  public isEmpty(): boolean {
    return this.items.length === 0;
  }

  public enqueue(element: T): void {
    this.items.push(element);
  }

  public dequeue(): T | null {
    return this.items.shift() ?? null;
  }

  public front(): T | null {
    return this.items.length > 0 ? this.items[0] : null;
  }

  public rear(): T | null {
    return this.items.length > 0
      ? this.items[this.items.length - 1]
      : null;
  }

  public size(): number {
    return this.items.length;
  }
}


class Patient {
  constructor(
    private id: number,
    private name: string,
    private examType: string
  ) {}

  public getId(): number { return this.id; }
  public getName(): string { return this.name; }
  public getExamType(): string { return this.examType; }

  public toString(): string {
    return 'Turno#${this.id} | ${this.name} | Examen: ${this.examType}'
  }
}


class Laboratory {
  private queue: Queue<Patient>;
  private nextId: number;

  constructor() {
    this.queue = new Queue<Patient>();
    this.nextId = 1;
  }


  public takeTurn(name: string, examType: string): void {
    const patient = new Patient(this.nextId++, name, examType);
    this.queue.enqueue(patient);
    console.log('Enqueue: ${patient.toString()}');
  }

  
  public showNextPatient(): void {
    const next = this.queue.front();
    console.log(next ? 'Front: ${next.toString()}' : "Front: cola vacia");
  }

  
  public showLastPatient(): void {
    const last = this.queue.rear();
    console.log(last ? 'Rear: ${last.toString()} : "Rear: cola vacia");
  }

 
  public showQueueSize(): void {
    console.log('Size: ${this.queue.size()}');
  }


  public attendPatient(): void {
    const patient = this.queue.dequeue();

    if (!patient) {
      console.log("Dequeue: no hay pacientes en espera");
      return;
    }

    console.log('Dequeue: atendiendo ${patient.toString()}');
    console.log('Paciente ${patient.getName()} atendido correctamente');
  }
}


const lab = new Laboratory();


lab.showQueueSize();
lab.showNextPatient();
lab.showLastPatient();


lab.takeTurn("Ana", "Sangre");
lab.takeTurn("Luis", "Orina");
lab.takeTurn("Sofia", "Rayos X");


lab.showQueueSize();
lab.showNextPatient();
lab.showLastPatient();

lab.attendPatient();
lab.showQueueSize();
lab.showNextPatient();

lab.attendPatient();
lab.attendPatient();
lab.attendPatient(); // ya no hay pacientes