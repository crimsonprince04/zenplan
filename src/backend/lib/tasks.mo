import List "mo:core/List";
import Time "mo:core/Time";
import TaskTypes "../types/tasks";
import Common "../types/common";

module {
  public func createTask(
    tasks : List.List<TaskTypes.Task>,
    nextId : Nat,
    args : TaskTypes.CreateTaskArgs,
    now : Common.Timestamp,
  ) : (TaskTypes.Task, Nat) {
    let task : TaskTypes.Task = {
      id = nextId;
      title = args.title;
      time = args.time;
      priority = args.priority;
      category = args.category;
      completed = false;
      dateCreated = now;
    };
    tasks.add(task);
    (task, nextId + 1);
  };

  public func getTasks(tasks : List.List<TaskTypes.Task>) : [TaskTypes.Task] {
    tasks.toArray();
  };

  public func updateTask(
    tasks : List.List<TaskTypes.Task>,
    args : TaskTypes.UpdateTaskArgs,
  ) : Bool {
    var found = false;
    tasks.mapInPlace(func(t) {
      if (t.id == args.id) {
        found := true;
        { t with title = args.title; time = args.time; priority = args.priority; category = args.category };
      } else { t };
    });
    found;
  };

  public func deleteTask(
    tasks : List.List<TaskTypes.Task>,
    id : Common.TaskId,
  ) : Bool {
    let sizeBefore = tasks.size();
    let filtered = tasks.filter(func(t) { t.id != id });
    tasks.clear();
    tasks.append(filtered);
    tasks.size() < sizeBefore;
  };

  public func toggleTaskComplete(
    tasks : List.List<TaskTypes.Task>,
    id : Common.TaskId,
  ) : Bool {
    var found = false;
    tasks.mapInPlace(func(t) {
      if (t.id == id) {
        found := true;
        { t with completed = not t.completed };
      } else { t };
    });
    found;
  };
};
