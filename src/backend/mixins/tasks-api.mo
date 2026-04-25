import List "mo:core/List";
import Time "mo:core/Time";
import TaskTypes "../types/tasks";
import Common "../types/common";
import TaskLib "../lib/tasks";

mixin (
  tasks : List.List<TaskTypes.Task>,
  nextTaskId : Common.Counter,
) {
  public func createTask(args : TaskTypes.CreateTaskArgs) : async TaskTypes.Task {
    let now = Time.now();
    let (task, newId) = TaskLib.createTask(tasks, nextTaskId.value, args, now);
    nextTaskId.value := newId;
    task;
  };

  public query func getTasks() : async [TaskTypes.Task] {
    TaskLib.getTasks(tasks);
  };

  public func updateTask(args : TaskTypes.UpdateTaskArgs) : async Bool {
    TaskLib.updateTask(tasks, args);
  };

  public func deleteTask(id : Common.TaskId) : async Bool {
    TaskLib.deleteTask(tasks, id);
  };

  public func toggleTaskComplete(id : Common.TaskId) : async Bool {
    TaskLib.toggleTaskComplete(tasks, id);
  };
};
