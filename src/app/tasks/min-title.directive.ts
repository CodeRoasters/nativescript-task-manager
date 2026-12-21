import { Directive, forwardRef } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';
@Directive({selector:'[appMinTitle]',providers:[{provide:NG_VALIDATORS,useExisting:forwardRef(()=>MinTitleDirective),multi:true}]})
export class MinTitleDirective implements Validator {
 validate(control: AbstractControl): ValidationErrors | null { return String(control.value || '').trim().length >= 3 ? null : {minTitle:true}; }
}