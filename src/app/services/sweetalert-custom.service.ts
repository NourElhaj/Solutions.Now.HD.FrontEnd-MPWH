import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class SweetalertCustomService {

  constructor(private translate: TranslateService) {}

  async onDelete() {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-success mx-1",
        cancelButton: "btn btn-danger mx-1",
        popup: "h6"
      },
      width: 400,
      buttonsStyling: false
    });

    const translatedTitle = await this.getTranslatedText('CONFIRM_DELETE_TITLE');
    const translatedText = await this.getTranslatedText('CONFIRM_DELETE_TEXT');
    const translatedConfirmButtonText = await this.getTranslatedText('CONFIRM_DELETE_CONFIRM_BUTTON_TEXT');
    const translatedCancelButtonText = await this.getTranslatedText('CONFIRM_DELETE_CANCEL_BUTTON_TEXT');

    const result = await swalWithBootstrapButtons.fire({
      title: translatedTitle,
      text: translatedText,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: translatedConfirmButtonText,
      cancelButtonText: translatedCancelButtonText,
      reverseButtons: true,
    });

    if (result.isConfirmed) {
      await this.onSuccessDelete();
    }
    return result.isConfirmed;
  }

  async onSuccessDelete() {
    const translatedTitle = await this.getTranslatedText('DELETE_SUCCESS_TITLE');
    const translatedText = await this.getTranslatedText('DELETE_SUCCESS_TEXT');

    await Swal.fire({
      customClass: {
        confirmButton: "btn btn-success mx-1",
        cancelButton: "btn btn-danger mx-1",
        popup: "h6"
      },
      title: translatedTitle,
      // text: translatedText,
      icon: "success",
      width: 400,
      buttonsStyling: false
    });
  }

  private getTranslatedText(key: string): Promise<string> {
    return this.translate.get(key).toPromise();
  }
}

// import { Injectable } from '@angular/core';
// import Swal from 'sweetalert2';
// import { TranslateService } from '@ngx-translate/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class SweetalertCustomService {

//   constructor(private translate: TranslateService) { }

//   async onDelete() {
//     const swalWithBootstrapButtons = Swal.mixin({
//       customClass: {
//         confirmButton: "btn btn-success mx-1",
//         cancelButton: "btn btn-danger mx-1",
//         popup: "h6"
//       },
//       width: 400,
//       buttonsStyling: false
//     });

//     const translatedTitle = await this.translate.get('CONFIRM_DELETE_TITLE').toPromise();
//     const translatedText = await this.translate.get('CONFIRM_DELETE_TEXT').toPromise();
//     const translatedConfirmButtonText = await this.translate.get('CONFIRM_DELETE_CONFIRM_BUTTON_TEXT').toPromise();
//     const translatedCancelButtonText = await this.translate.get('CONFIRM_DELETE_CANCEL_BUTTON_TEXT').toPromise();

//     const result = await swalWithBootstrapButtons.fire({
//       title: translatedTitle,
//       text: translatedText,
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#3085d6",
//       cancelButtonColor: "#d33",
//       confirmButtonText: translatedConfirmButtonText,
//       cancelButtonText: translatedCancelButtonText,
//       reverseButtons: true,
//     });

//     if (result.isConfirmed) {
//       await this.onSuccessDelete();
//     }
//     return result.isConfirmed;
//   }

//   async onSuccessDelete() {
//     const translatedTitle = await this.translate.get('DELETE_SUCCESS_TITLE').toPromise();
//     const translatedText = await this.translate.get('DELETE_SUCCESS_TEXT').toPromise();

//     await Swal.fire({
//       customClass: {
//         confirmButton: "btn btn-success mx-1",
//         cancelButton: "btn btn-danger mx-1",
//         popup: "h6"
//       },
//       title: translatedTitle,
//       text: translatedText,
//       icon: "success",
//       width: 400,
//       buttonsStyling: false
//     });
//   }
// }
