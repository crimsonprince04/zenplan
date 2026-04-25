import Common "common";

module {
  public type Task = {
    id : Common.TaskId;
    title : Text;
    time : Text;
    priority : Text; // "low" | "medium" | "high"
    category : Text;
    completed : Bool;
    dateCreated : Common.Timestamp;
  };

  public type CreateTaskArgs = {
    title : Text;
    time : Text;
    priority : Text;
    category : Text;
  };

  public type UpdateTaskArgs = {
    id : Common.TaskId;
    title : Text;
    time : Text;
    priority : Text;
    category : Text;
  };
};
