import { Component } from '@angular/core';
import { ViewPanel } from "../../../directives/view-panel";
import { MatIcon } from "@angular/material/icon";
import { MatRadioGroup, MatRadioButton } from "@angular/material/radio";


@Component({
  selector: 'app-pyment-form',
  imports: [ViewPanel, MatIcon, MatRadioGroup, MatRadioButton],
  templateUrl: './pyment-form.html',
  styleUrl: './pyment-form.scss',
})
export class PymentForm {}
