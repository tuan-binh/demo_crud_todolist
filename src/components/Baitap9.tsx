import { Component } from 'react';

type Task = {
  id: number;
  taskName: string;
  completed: boolean;
};
type InitialState = {
  taskName: string;
  tasks: Task[];
  isEdit: boolean;
  editId: number | null;
};
export default class Baitap9 extends Component<object, InitialState> {
  constructor(props: object) {
    super(props);
    this.state = {
      taskName: '',
      isEdit: false,
      editId: null,
      //   tasks: JSON.parse(localStorage.getItem("tasks") || "[]"),
      tasks: [
        {
          id: 1,
          taskName: 'công việc 1',
          completed: true,
        },
        {
          id: 2,
          taskName: 'công việc 2',
          completed: true,
        },
        {
          id: 3,
          taskName: 'công việc 3',
          completed: false,
        },
      ],
    };
  }

  // thêm
  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    this.setState({
      ...this.state,
      taskName: e.target.value,
    });
  };
  handleSubmit = () => {
    if (this.state.taskName === '') {
      alert('Dữ liệu trống!');
    } else {
      if (this.state.isEdit) {
        // chức năng sửa
        // tìm vị trí index thông qua id
        this.setState({
          ...this.state,
          taskName: '',
          editId: null,
          isEdit: false,
          tasks: this.state.tasks.map((element) => {
            if (element.id === this.state.editId) {
              return {
                ...element,
                taskName: this.state.taskName,
              };
            } else {
              return element;
            }
          }),
        });
      } else {
        // chức năng thêm
        const newObj = {
          id: new Date().getTime(),
          taskName: this.state.taskName,
          completed: false,
        };
        this.setState({
          ...this.state,
          tasks: [...this.state.tasks, newObj],
          taskName: '',
        });
      }
    }
  };

  // sửa
  /**
   * b1: định hàm show thông tin (id - parameter)
   *      - tìm đối tượng lưu vào
   * yêu cầu:
   *  - hiện thị dữ liệu cũ lên form
   *      - bấm vào nút sửa gửi id lên
   *      - tìm đối tượng đó thông quá id
   *      - gán taskName, id, isEdit
   *  - submit sau khi sửa\
   *      - nó sử dụng chung handleSubmit
   *      - phân biêt thêm mới hoặc sửa thông qua isEdit
   *      - sử dụng map để thay đổi đối tượng (thay đổi các phần tử theo 1 cái điều kiện)
   */
  handleEdit = (id: number) => {
    let edit = this.state.tasks.find((e) => e.id === id);
    if (edit) {
      this.setState({
        ...this.state,
        taskName: edit.taskName,
        isEdit: true,
        editId: id,
      });
    }
  };
  // xóa
  /**
   *  định nghĩa hàm xóa (parameter - id)
   *    thêm cái confirm ()
   *    tìm index muốn xóa findIndex()
   *    vẫn sử dụng thêm setState - xóa : filter
   *
   *
   */
  // check task (hoàn thành hay không checkbox)
  // đếm số task hoàn thành

  render() {
    return (
      <div>
        <h1> DANH SÁCH CÔNG VIỆC</h1>
        <input type="text" placeholder="thêm công việc" value={this.state.taskName} onChange={this.handleChange} />
        <button onClick={this.handleSubmit}>{this.state.isEdit ? 'Cập nhật' : 'Thêm'}</button>
        <ul>
          {this.state.tasks.map((item) => {
            return (
              <ol>
                <input checked={item.completed === true} type="checkbox" />
                {item.completed ? (
                  <span style={{ textDecoration: 'line-through' }}>{item.taskName}</span>
                ) : (
                  <span>{item.taskName}</span>
                )}
                <button onClick={() => this.handleEdit(item.id)}>Sửa</button>
                <button>Xóa</button>
              </ol>
            );
          })}
        </ul>
        <p>Số lượng công việc hoàn thành / tổng số công việc</p>
      </div>
    );
  }
}
